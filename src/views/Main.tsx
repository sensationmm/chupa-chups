import * as Styled from './Main.styles';
import { useFaceDetection } from 'react-use-face-detection';
import { FACE_DETECTION_PROPS } from '../config/faceDetection';
import { RefObject, useEffect, useMemo, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import drawOnCanvas from '../utils/canvas';
import { loadModel } from '../utils/tensorflowModel';
import * as tf from '@tensorflow/tfjs';

import { ReactComponent as ChupaAngry } from '../assets/images/emotions/angry.svg';
import { ReactComponent as ChupaDisgust } from '../assets/images/emotions/disgust.svg';
import { ReactComponent as ChupaFear } from '../assets/images/emotions/fear.svg';
import { ReactComponent as ChupaHappy } from '../assets/images/emotions/happy.svg';
import { ReactComponent as ChupaNeutral } from '../assets/images/emotions/neutral.svg';
import { ReactComponent as ChupaSad } from '../assets/images/emotions/sad.svg';
import { ReactComponent as ChupaSurprise } from '../assets/images/emotions/surprise.svg';
import ChupaBotFallback from '../components/ChupaBotFallback/ChupBotFallback';
import Navigation from '../components/Navigation/Navigation';

type stateType = { model: any; facingMode: string; isModelSet: boolean };

type IEmotion = 'neutral' | 'angry' | 'happy' | 'sad' | 'fear' | 'disgust' | 'surprise';

type IEmojiLocation = { x: string; y: string };

const _init_state = {
  model: null,
  isModelSet: false,
  facingMode: 'user',
};

const Main = () => {
  const { webcamRef, boundingBox } = useFaceDetection(FACE_DETECTION_PROPS);

  const $webcamContainer = useRef<HTMLDivElement>(null);
  let canvasRef = useRef<HTMLCanvasElement>(null);
  const [emotion, setEmotion] = useState<IEmotion | undefined>('neutral');
  const originalLocation = useMemo<IEmojiLocation>(() => ({ x: '50%', y: '50%' }), []);
  const [location, setLocation] = useState<IEmojiLocation>(originalLocation);

  const [state, setState]: [stateType, Function] = useState(_init_state);

  const webcamConstraints = {
    width: $webcamContainer.current?.clientWidth,
    height: $webcamContainer.current?.clientHeight,
    facingMode: 'user',
  };

  const zoom = 1.2;
  const aspectRatio = ($webcamContainer.current?.clientWidth || 0) / ($webcamContainer.current?.clientHeight || 0);
  const canvasWidth = ($webcamContainer.current?.clientWidth || 0) * zoom;
  const canvasHeight = ($webcamContainer.current?.clientHeight || 0) * (zoom * aspectRatio);

  const convertLocation = (loc: number, type: 'x' | 'y') => {
    const adjustment = type === 'y' ? 90 : 100;
    return `${adjustment - loc * 100}%`;
  };

  useEffect(() => {
    const setEmoji = (emoji: IEmotion, confidence: string, locationX: number, locationY: number) => {
      parseInt(confidence) > 60 && setEmotion(emoji);
      setLocation({ x: convertLocation(locationX, 'x'), y: convertLocation(locationY, 'y') });
    };

    const clearEmoji = () => {
      setEmotion(undefined);
      setLocation(originalLocation);
    };

    const context = canvasRef.current?.getContext('2d') as CanvasRenderingContext2D;
    let animationFrameId: number;
    const render = () => {
      const predictedEmotion = drawOnCanvas(
        state,
        context,
        (webcamRef as RefObject<Webcam>)?.current?.video as CanvasImageSource,
        boundingBox,
        state.model
      );
      const emotionResult = predictedEmotion?.[0] as IEmotion;
      const emotionConfidence = predictedEmotion?.[1] as string;
      !predictedEmotion
        ? clearEmoji()
        : setEmoji(emotionResult, emotionConfidence, boundingBox[0]?.xCenter, boundingBox[0]?.yCenter);

      animationFrameId = window.requestAnimationFrame(render);
      return window.cancelAnimationFrame(animationFrameId); // Moved from after render??
    };
    render();
  }, [canvasRef, webcamRef, boundingBox, state, originalLocation]);

  useEffect(() => {
    if (!state.isModelSet) {
      // MODEL EMOTION RECOGNITION
      tf.ready().then(() =>
        loadModel(
          'https://raw.githubusercontent.com/clementreiffers/emotion-recognition-website/main/resnet50js_ferplus/model.json',
          setState,
          state
        )
      );
    }
  }, [state, setState]);

  const getEmotion = (emotion?: IEmotion) => {
    switch (emotion) {
      case undefined:
        return <ChupaBotFallback />;
      case 'angry':
        return <ChupaAngry />;
      case 'disgust':
        return <ChupaDisgust />;
      case 'fear':
        return <ChupaFear />;
      case 'happy':
        return <ChupaHappy />;
      case 'sad':
        return <ChupaSad />;
      case 'surprise':
        return <ChupaSurprise />;
      case 'neutral':
      default:
        return <ChupaNeutral />;
    }
  };

  return (
    <Styled.Container>
      <Styled.ChupBot ref={$webcamContainer}>
        <Styled.ChupBotHead style={{ left: location.x, top: location.y }}>{getEmotion(emotion)}</Styled.ChupBotHead>
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          className='canvas'
          style={{ display: 'none' }}
        />
        <Webcam
          audio={false}
          width={webcamConstraints.width}
          height={webcamConstraints.height}
          mirrored={true}
          ref={webcamRef}
          videoConstraints={webcamConstraints}
          style={{ display: 'none' }}
        />
      </Styled.ChupBot>

      {!emotion && <Styled.Warning>Stand in front of the Camera!</Styled.Warning>}

      <Styled.Navigation>
        <Navigation />
      </Styled.Navigation>
    </Styled.Container>
  );
};

export default Main;
