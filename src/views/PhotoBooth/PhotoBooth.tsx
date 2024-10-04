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
import Background1 from '../../assets/images/BG1.jpg';
import Background2 from '../../assets/images/BG2.jpg';
import Background3 from '../../assets/images/BG3.jpg';
import Elephant from '../../assets/images/filter-elephant.png';
import Dinosaur from '../../assets/images/filter-dinosaur.png';
import Tiger from '../../assets/images/filter-tiger.png';
import { genUuid } from '../../utils/genUuid';
// import NoseElephant from '../../assets/images/nose-elephant.png';
import config from '../../config/photo-booth.json';
import QRCode from 'react-qr-code';
import { StepsEnum } from './steps';
import Badges from './Badges';

const PhotoBooth = () => {
  const navigate = useNavigate();
  const [stepNum, setStepNum] = useState<StepsEnum>(StepsEnum.SELECT_FILTER);
  const [url, setUrl] = useState<string>('');

  const { webcamRef } = useFaceDetectionContext();
  const [cameraReady, setCameraReady] = useState<boolean>(true);
  const [takePictureCountdown, setTakePictureCountdown] = useState<number>(3);

  const [pictureData, setPictureData] = useState<string>('');
  const [finalSelfieData, setFinalSelfieData] = useState<string>('');
  const [pictureCaptured, setPictureCaptured] = useState<boolean>(false);
  const [pictureReady, setPictureReady] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const imgRef = useRef<HTMLImageElement>(null!);

  let ctx: CanvasRenderingContext2D = null!;
  let selfieSegmentation: SelfieSegmentation;
  let sendSegmentationInterval: NodeJS.Timer;
  let takePictureInterval: NodeJS.Timer;

  const [selectedBackground, setSelectedBackground] = useState<number>(0);
  const [selectedFilter, setSelectedFilter] = useState<number>(0);

  useEffect(() => {
    if (webcamRef?.current && stepNum > 0 && stepNum < 4) {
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
    '',
  ];
  const labels = ['Start', 'Continue', 'Capture', '', 'Finish', 'Restart'];
  const backgrounds = [Background1, Background2, Background3];
  const filters = [Elephant, Dinosaur, Tiger];
  // const faces = [
  //   { nose: NoseElephant, earLeft: undefined, earRight: undefined },
  //   { nose: undefined, earLeft: undefined, earRight: undefined },
  //   { nose: undefined, earLeft: undefined, earRight: undefined },
  // ];

  useEffect(() => {
    if (takePictureCountdown === 0) {
      clearInterval(sendSegmentationInterval);
      clearInterval(takePictureInterval);
      selfieSegmentation?.close();
      setCameraReady(false);
      setPictureCaptured(true);
    }
  }, [takePictureCountdown]);

  useEffect(() => {
    stepNum === StepsEnum.PHOTO_CAPTURE && takePicture();
  }, [stepNum]);

  useEffect(() => {
    if (takePictureCountdown === 0 && stepNum !== StepsEnum.SELECT_BADGES && stepNum !== StepsEnum.DOWNLOAD) {
      clearInterval(takePictureInterval);
      setPictureData(canvasRef?.current.toDataURL());
      setStepNum(StepsEnum.SELECT_BADGES);
    }
  }, [takePictureCountdown]);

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
    {},
  ];

  const takePicture = () => {
    takePictureInterval = setInterval(
      () => setTakePictureCountdown((oldNumber) => (oldNumber - 1 > 0 ? oldNumber - 1 : 0)),
      1000
    );
  };

  const savePhoto = () => {
    const uuid = genUuid();
    setUrl(config.s3BucketUrl + uuid + '.png');

    fetch(config.uploadUrl, {
      method: 'POST',
      cache: 'no-cache',
      headers: {
        Accept: 'application/json',
      },
      body: JSON.stringify({
        imageBase64: finalSelfieData,
        uuid,
        format: 'png',
        bucketName: 'chupa-chups-selfie-experience-images',
      }),
    })
      .then((response) => {
        setPictureReady(true);
        return response.json();
      })
      .then(console.log)
      .catch(console.error);
  };

  const onPrevStep = () => {
    if (stepNum > 0 && stepNum !== StepsEnum.SELECT_BADGES) {
      setStepNum(stepNum - 1);
    } else if (stepNum === StepsEnum.SELECT_BADGES) {
      setStepNum(StepsEnum.SELECT_FILTER);
      setTakePictureCountdown(3);
    } else {
      navigate('/main');
    }
  };

  const onNextStep = () => {
    if (stepNum < 4 || stepNum === 5) {
      setStepNum(stepNum + 1);
    } else if (stepNum === 4) {
      setStepNum(stepNum + 1);
      savePhoto();
    } else {
      navigate('/photo-booth');
    }
  };

  return (
    <Layout
      Icon={IconPhotoBooth}
      labelPrimary={labels[stepNum]}
      actionPrimary={onNextStep}
      actionSecondary={onPrevStep}
      hideHeader={stepNum === StepsEnum.PHOTO_CAPTURE || (stepNum === StepsEnum.DOWNLOAD && !pictureReady)}
    >
      {stepNum === StepsEnum.START ? (
        <Styled.Intro>
          <img src={PhotoBoothCover} alt='PhotoBooth' />
        </Styled.Intro>
      ) : (
        <Styled.Container>
          {titles[stepNum]}

          <Styled.Camera style={{ top: stepNum === StepsEnum.DOWNLOAD ? '170px' : undefined }}>
            {!cameraReady && !pictureCaptured && (
              <Styled.CameraLoader>
                <Loader color={palette.secondary.main} size={200} />
              </Styled.CameraLoader>
            )}

            {stepNum <= StepsEnum.PHOTO_CAPTURE && (
              <>
                <canvas
                  style={{ position: 'relative', top: 0, zIndex: 8 }}
                  ref={canvasRef}
                  width={webcamConstraints.width}
                  height={webcamConstraints.width}
                />

                <img
                  style={{
                    position: 'absolute',
                    top: 0,
                    display: cameraReady || pictureCaptured ? 'block' : 'none',
                    zIndex: 2,
                  }}
                  ref={imgRef}
                  src={backgrounds[selectedBackground]}
                  width={webcamConstraints.width}
                  height={webcamConstraints.width}
                  alt=''
                />
              </>
            )}

            {stepNum === StepsEnum.SELECT_BADGES && (
              <Badges
                pictureData={pictureData}
                saveCanvas={setFinalSelfieData}
                selectedBackground={backgrounds[selectedBackground]}
              />
            )}

            {stepNum === StepsEnum.DOWNLOAD && (
              <img
                src={finalSelfieData}
                style={{ position: 'absolute', top: '-50px', left: '-50px' }}
                alt='Having Fun in BCN'
              />
            )}

            {(cameraReady || pictureCaptured) && stepNum !== StepsEnum.DOWNLOAD && (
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
            {[StepsEnum.SELECT_SCENE, StepsEnum.SELECT_FILTER].includes(stepNum) &&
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

          {stepNum === StepsEnum.PHOTO_CAPTURE && (
            <Styled.Countdown style={{ top: `${(webcamConstraints.width || 0) + 70}px` }}>
              <Styled.CountdownItem selected={takePictureCountdown === 3}>3</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 2}>2</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 1}>1</Styled.CountdownItem>
            </Styled.Countdown>
          )}

          {stepNum === StepsEnum.SELECT_BADGES && <Styled.CameraFlash />}

          {stepNum === StepsEnum.DOWNLOAD && !pictureReady && (
            <Styled.LoadingQRCode style={{ top: `${(webcamConstraints.width || 0) + 240}px` }}>
              <Loader color={palette.secondary.main} size={200} />
            </Styled.LoadingQRCode>
          )}

          {stepNum === StepsEnum.DOWNLOAD && pictureReady && (
            <Styled.ShowQRCode style={{ top: `${(webcamConstraints.width || 0) + 220}px` }}>
              <Styled.QRCodeContainer>
                Scan Me
                <Styled.QRCodeInnerContainer>
                  <QRCode id='qr-code' size={150} value={url} viewBox={`0 0 150 150`} />
                </Styled.QRCodeInnerContainer>
              </Styled.QRCodeContainer>
              <h2>
                To download your <em>selfie</em>
              </h2>
            </Styled.ShowQRCode>
          )}
        </Styled.Container>
      )}
    </Layout>
  );
};

export default PhotoBooth;
