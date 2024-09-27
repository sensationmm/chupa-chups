/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from 'react';
import * as Styled from './PhotoBooth.styles';
import { useFaceDetectionContext } from '../../context/FaceDetectionContext';
import Background1 from '../../assets/images/BG1.png';
import Background2 from '../../assets/images/BG2.png';
import Background3 from '../../assets/images/BG3.png';
import Loader from 'react-spinners/PuffLoader';

import { SelfieSegmentation, Results } from '@mediapipe/selfie_segmentation';
import { Camera } from '@mediapipe/camera_utils';
import palette from '../../colors';

const SelectBackground = () => {
  const { webcamRef } = useFaceDetectionContext();
  const [cameraReady, setCameraReady] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const $photoBoothWebcamContainer = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null!);

  let ctx: CanvasRenderingContext2D = null!;
  let selfieSegmentation: SelfieSegmentation;

  const [selectedBackground, setSelectedBackground] = useState<number>(2);

  useEffect(() => {
    if (webcamRef?.current) {
      setSelectedBackground(0);
      init();
    }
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
          width: { max: $photoBoothWebcamContainer.current?.clientWidth },
          height: { max: $photoBoothWebcamContainer.current?.clientWidth },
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
      // webcamRef.current.props.onUserMedia = async () => {
      //   await selfieSegmentation.send({ image: webcamRef.current });
      // };
      // selfieSegmentation.send({ image: webcamRef.current });

      const camera = new Camera(webcamRef.current, {
        onFrame: async () => {
          await selfieSegmentation.send({ image: webcamRef.current });
        },
        width: $photoBoothWebcamContainer.current?.clientWidth,
        height: $photoBoothWebcamContainer.current?.clientWidth,
      });
      camera.start();
    } catch (error) {
      console.log(error);
    }
  };

  const onResults = (results: Results): void => {
    setCameraReady(true);
    if (!ctx || !$photoBoothWebcamContainer?.current) return;
    ctx.save();
    ctx.clearRect(0, 0, $photoBoothWebcamContainer.current.clientWidth, $photoBoothWebcamContainer.current.clientWidth);
    ctx.drawImage(
      results.segmentationMask,
      0,
      0,
      $photoBoothWebcamContainer.current.clientWidth,
      $photoBoothWebcamContainer.current.clientWidth
    );

    // Only overwrite existing pixels.
    ctx.globalCompositeOperation = 'source-out';
    ctx.drawImage(
      imgRef.current,
      0,
      0,
      $photoBoothWebcamContainer.current.clientWidth,
      $photoBoothWebcamContainer.current.clientWidth
    );
    ctx.drawImage(
      results.image,
      0,
      0,
      $photoBoothWebcamContainer.current.clientWidth,
      $photoBoothWebcamContainer.current.clientWidth
    );
    ctx.restore();
    // props.setIsCanvasRendered(true);
  };

  return (
    <Styled.Container>
      <h1>
        Choose a <em>scene</em>
      </h1>

      <Styled.Camera ref={$photoBoothWebcamContainer}>
        {!cameraReady && (
          <Styled.CameraLoader>
            <Loader color={palette.secondary.main} size={200} />
          </Styled.CameraLoader>
        )}

        <canvas
          style={{ position: 'relative', top: 0, zIndex: 8 }}
          ref={canvasRef}
          width={$photoBoothWebcamContainer.current?.clientWidth}
          height={$photoBoothWebcamContainer.current?.clientWidth}
        />

        <img
          style={{ position: 'absolute', top: 0, display: cameraReady ? 'block' : 'none', zIndex: 2 }}
          ref={imgRef}
          src={backgrounds[selectedBackground]}
          width={$photoBoothWebcamContainer.current?.clientWidth}
          height={$photoBoothWebcamContainer.current?.clientWidth}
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

      <Styled.Options style={{ top: `${($photoBoothWebcamContainer.current?.clientWidth || 0) + 70}px` }}>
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
