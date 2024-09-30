/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from 'react';
import * as Styled from './PhotoBooth.styles';
import { useFaceDetectionContext } from '../../context/FaceDetectionContext';
import Background1 from '../../assets/images/BG1.png';
import Background2 from '../../assets/images/BG2.png';
import Background3 from '../../assets/images/BG3.png';
import Loader from 'react-spinners/PuffLoader';

import { SelfieSegmentation, Results } from '@mediapipe/selfie_segmentation';
import palette from '../../colors';
import { webcamConstraints } from '../../config/camera';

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
          style={{ position: 'absolute', top: 0, display: cameraReady ? 'block' : 'none', zIndex: 2 }}
          ref={imgRef}
          src={backgrounds[selectedBackground]}
          width={webcamConstraints.width}
          height={webcamConstraints.width}
          alt=''
        />

        <video
          autoPlay
          ref={webcamRef}
          width={$photoBoothWebcamContainer.current?.clientWidth}
          height={$photoBoothWebcamContainer.current?.clientWidth}
          style={{ position: 'absolute', top: 0, zIndex: 1, display: 'none' }}
        />

        {cameraReady && (
          <Styled.Tagline>
            Having <em>fun</em> in <em>BCN</em>
          </Styled.Tagline>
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
