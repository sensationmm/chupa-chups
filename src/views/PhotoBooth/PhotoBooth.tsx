/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as IconPhotoBooth } from '../../assets/images/icon-photobooth.svg';
import Layout from '../../components/Layout/Layout';
import PhotoBoothCover from '../../assets/images/photo-booth.png';
import * as Styled from './PhotoBooth.styles';
import { useFaceDetectionContext } from '../../context/FaceDetectionContext';
import { Results, SelfieSegmentation } from '@mediapipe/selfie_segmentation';
import { webcamConstraints } from '../../config/camera';
import Loader from 'react-spinners/PuffLoader';
import palette from '../../colors';
import { ReactComponent as Icon } from '../../assets/images/chupa-chups-icon.svg';
import Background1 from '../../assets/images/BG1.png';
import Background2 from '../../assets/images/BG2.png';
import Background3 from '../../assets/images/BG3.png';
import Elephant from '../../assets/images/filter-elephant.png';
import Dinosaur from '../../assets/images/filter-dinosaur.png';
import Tiger from '../../assets/images/filter-tiger.png';
// import NoseElephant from '../../assets/images/nose-elephant.png';

const PhotoBooth = () => {
  const navigate = useNavigate();
  const [stepNum, setStepNum] = useState<number>(2);

  const { webcamRef } = useFaceDetectionContext();
  const [cameraReady, setCameraReady] = useState<boolean>(true);
  const [takePictureCountdown, setTakePictureCountdown] = useState<number>(3);

  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const imgRef = useRef<HTMLImageElement>(null!);

  let ctx: CanvasRenderingContext2D = null!;
  let selfieSegmentation: SelfieSegmentation;
  let sendSegmentationInterval: NodeJS.Timer;
  let takePictureInterval: NodeJS.Timer;

  const [selectedBackground, setSelectedBackground] = useState<number>(0);
  const [selectedFilter, setSelectedFilter] = useState<number>(0);

  useEffect(() => {
    if (webcamRef?.current && stepNum > 0) {
      init();
    }

    return () => {
      clearInterval(sendSegmentationInterval);
      clearInterval(takePictureInterval);
      selfieSegmentation?.close();
    };
  }, [stepNum]);

  const titles = [
    '',
    <h1>
      Choose a <em>scene</em>
    </h1>,
    <h1>
      Pick a <em>face</em>
    </h1>,
    <h1>
      Strike a <em>pose</em>
    </h1>,
    <h1>
      Add <em>badges</em>
    </h1>,
  ];
  const labels = ['Start', 'Continue', 'Capture', '', 'Finish'];
  const backgrounds = [Background1, Background2, Background3];
  const filters = [Elephant, Dinosaur, Tiger];
  // const faces = [
  //   { nose: NoseElephant, earLeft: undefined, earRight: undefined },
  //   { nose: undefined, earLeft: undefined, earRight: undefined },
  //   { nose: undefined, earLeft: undefined, earRight: undefined },
  // ];

  const init = (): void => {
    try {
      selfieSegmentation = new SelfieSegmentation({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`,
      });

      if (canvasRef?.current) {
        ctx = canvasRef.current.getContext('2d') as CanvasRenderingContext2D;
      }

      const constraints = {
        video: {
          width: { max: webcamConstraints.width },
          height: { max: webcamConstraints.height },
        },
      };
      navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
        if (webcamRef?.current) {
          webcamRef.current.srcObject = stream;
        }
      });

      selfieSegmentation.setOptions({
        modelSelection: 1,
        selfieMode: true,
      });

      selfieSegmentation.onResults(onResults);

      const sendToSegmentation = async () => {
        if (webcamRef.current && webcamRef.current.video.readyState === 4) {
          const video = webcamRef.current.video;
          await selfieSegmentation.send({ image: video });
        }
      };

      sendSegmentationInterval = setInterval(sendToSegmentation, 100);
    } catch (error) {
      console.log(error);
    }
  };

  const onResults = (results: Results): void => {
    setCameraReady(true);
    if (!ctx) return;
    ctx.save();
    ctx.clearRect(0, 0, webcamConstraints.width, webcamConstraints.height);
    ctx.drawImage(results.segmentationMask, 0, 0, webcamConstraints.width, webcamConstraints.height);

    // Only overwrite existing pixels.
    ctx.globalCompositeOperation = 'source-out';
    ctx.drawImage(imgRef.current, 0, 0, webcamConstraints.width, webcamConstraints.height);
    ctx.drawImage(results.image, 0, 0, webcamConstraints.width, webcamConstraints.height);
    ctx.restore();
  };

  const stepOptions = [
    {},
    { options: backgrounds, selected: selectedBackground, setSelected: setSelectedBackground },
    { options: filters, selected: selectedFilter, setSelected: setSelectedFilter },
  ];

  const takePicture = () => {
    takePictureInterval = setInterval(
      () => setTakePictureCountdown((oldNumber) => (oldNumber - 1 > 0 ? oldNumber - 1 : 0)),
      1000
    );
  };

  useEffect(() => {
    stepNum === 3 && takePicture();
  }, [stepNum]);

  useEffect(() => {
    if (takePictureCountdown === 0 && stepNum !== 4) {
      clearInterval(takePictureInterval);
      setStepNum(4);
    }
  }, [takePictureCountdown]);

  const onPrev = () => {
    if (stepNum > 0 && stepNum !== 4) {
      setStepNum(stepNum - 1);
    } else if (stepNum === 4) {
      setStepNum(2);
      setTakePictureCountdown(3);
    } else {
      navigate('/main');
    }
  };

  return (
    <Layout
      Icon={IconPhotoBooth}
      labelPrimary={labels[stepNum]}
      actionPrimary={() => setStepNum(stepNum + 1)}
      actionSecondary={onPrev}
      hideHeader={stepNum === 3}
    >
      {stepNum === 0 ? (
        <img src={PhotoBoothCover} alt='PhotoBooth' />
      ) : (
        <Styled.Container>
          {titles[stepNum]}

          <Styled.Camera>
            {!cameraReady && (
              <Styled.CameraLoader>
                <Loader color={palette.secondary.main} size={200} />
              </Styled.CameraLoader>
            )}

            <canvas
              style={{ position: 'relative', top: 0, zIndex: 8 }}
              ref={canvasRef}
              width={webcamConstraints.width}
              height={webcamConstraints.width}
            />

            <img
              style={{ position: 'absolute', top: 0, display: cameraReady ? 'block' : 'none', zIndex: 2 }}
              ref={imgRef}
              src={backgrounds[selectedBackground]}
              width={webcamConstraints.width}
              height={webcamConstraints.width}
              alt=''
            />

            {cameraReady && (
              <>
                <Styled.ChupaIcon>
                  <Icon />
                </Styled.ChupaIcon>
                <Styled.Tagline>
                  Having <em>fun</em> in <em>BCN</em>
                </Styled.Tagline>
              </>
            )}
          </Styled.Camera>

          <Styled.Options style={{ top: `${(webcamConstraints.width || 0) + 70}px` }}>
            {stepNum > 0 &&
              stepNum < 3 &&
              stepOptions[stepNum]?.options?.map((bg, count) => (
                <Styled.Option
                  key={`background-option-${count}`}
                  selected={stepOptions[stepNum].selected === count}
                  onClick={() => stepOptions[stepNum].setSelected?.(count)}
                >
                  <img src={bg} alt={`Background ${count + 1}`} />
                </Styled.Option>
              ))}
          </Styled.Options>

          {stepNum === 3 && (
            <Styled.Countdown style={{ top: `${(webcamConstraints.width || 0) + 70}px` }}>
              <Styled.CountdownItem selected={takePictureCountdown === 3}>3</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 2}>2</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 1}>1</Styled.CountdownItem>
            </Styled.Countdown>
          )}

          {stepNum === 4 && <Styled.CameraFlash />}
        </Styled.Container>
      )}
    </Layout>
  );
};

export default PhotoBooth;
