import { useEffect, useRef, useState } from 'react';
import Loader from 'react-spinners/PuffLoader';

import palette from 'src/colors';

import { webcamConstraints } from 'src/config/camera';
import { useFaceDetectionContext } from 'src/context/FaceDetectionContext';

import Background1 from 'src/assets/images/BG1.png';
import Background2 from 'src/assets/images/BG2.png';
import Background3 from 'src/assets/images/BG3.png';
import { ReactComponent as Icon } from 'src/assets/images/chupa-chups-icon.svg';

import * as Styled from './PhotoBooth.styles';

import { Results, SelfieSegmentation } from '@mediapipe/selfie_segmentation';

const SelectBackground = () => {
  const { webcamRef } = useFaceDetectionContext();
  const [cameraReady, setCameraReady] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const imgRef = useRef<HTMLImageElement>(null!);

  let ctx: CanvasRenderingContext2D = null!;
  let selfieSegmentation: SelfieSegmentation;
  let sendSegmentationInterval: NodeJS.Timer;

  const [selectedBackground, setSelectedBackground] = useState<number>(2);

  useEffect(() => {
    if (webcamRef?.current) {
      setSelectedBackground(0);
      init();
    }

    return () => {
      clearInterval(sendSegmentationInterval);
      selfieSegmentation.close();
    };
  }, []);

  const backgrounds = [Background1, Background2, Background3];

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
          height: { max: webcamConstraints.height },
          width: { max: webcamConstraints.width },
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

  return (
    <Styled.Container>
      <h1>
        Choose a <em>scene</em>
      </h1>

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
          style={{ display: cameraReady ? 'block' : 'none', position: 'absolute', top: 0, zIndex: 2 }}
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
        {backgrounds.map((bg, count) => (
          <Styled.Option
            key={`background-option-${count}`}
            selected={selectedBackground === count}
            onClick={() => setSelectedBackground(count)}
          >
            <img src={bg} alt={`Background ${count + 1}`} />
          </Styled.Option>
        ))}
      </Styled.Options>
    </Styled.Container>
  );
};

export default SelectBackground;
