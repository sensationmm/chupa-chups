import { useEffect, useMemo, useRef, useState } from 'react';
import ReactGA from 'react-ga4';

import { canvasConstraints } from 'src/config/camera';
import { useAnalyticsContext } from 'src/context/AnalyticsContext';
import { useFaceDetectionContext } from 'src/context/FaceDetectionContext';
import drawOnCanvas from 'src/utils/canvas';
import { loadModel } from 'src/utils/tensorflowModel';

import ChupaBotFallback from 'src/components/ChupaBotFallback/ChupBotFallback';
import Navigation from 'src/components/Navigation/Navigation';

import { ReactComponent as ChupaAngry } from 'src/assets/images/emotions/angry.svg';
import { ReactComponent as ChupaDisgust } from 'src/assets/images/emotions/disgust.svg';
import { ReactComponent as ChupaFear } from 'src/assets/images/emotions/fear.svg';
import { ReactComponent as ChupaHappy } from 'src/assets/images/emotions/happy.svg';
import { ReactComponent as ChupaNeutral } from 'src/assets/images/emotions/neutral.svg';
import { ReactComponent as ChupaSad } from 'src/assets/images/emotions/sad.svg';
import { ReactComponent as ChupaSurprise } from 'src/assets/images/emotions/surprise.svg';

import * as Styled from './Main.styles';

import * as tf from '@tensorflow/tfjs';

type stateType = { model: any; facingMode: string; isModelSet: boolean };

type IEmotion = 'neutral' | 'angry' | 'happy' | 'sad' | 'fear' | 'disgust' | 'surprise';

type IEmojiLocation = { x: string; y: string };

const _init_state = {
  facingMode: 'user',
  isModelSet: false,
  model: null,
};

const Main = () => {
  const { webcamRef, boundingBox } = useFaceDetectionContext();
  const { meaningfulSession, setMeaningfulSession } = useAnalyticsContext();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [emotion, setEmotion] = useState<IEmotion | undefined>('neutral');
  const originalLocation = useMemo<IEmojiLocation>(() => ({ x: '50%', y: '50%' }), []);
  const [location, setLocation] = useState<IEmojiLocation>(originalLocation);

  const [state, setState]: [stateType, Function] = useState(_init_state);

  const zoom = 1;
  const aspectRatio = canvasConstraints.width / canvasConstraints.height;
  const canvasWidth = canvasConstraints.width * zoom;
  const canvasHeight = canvasConstraints.height * (zoom * aspectRatio);

  const convertLocation = (loc: number, type: 'x' | 'y') => {
    const adjustment = type === 'y' ? 90 : 90;
    return `${adjustment - parseFloat(loc.toFixed(2)) * 100}%`;
  };

  useEffect(() => {
    const setEmoji = (emoji: IEmotion, confidence: string, locationX: number, locationY: number) => {
      (parseInt(confidence) > 60 || emoji === 'neutral') && setEmotion(emoji);
      setLocation({ x: convertLocation(locationX, 'x'), y: convertLocation(locationY, 'y') });
    };

    const clearEmoji = () => {
      setEmotion(undefined);
      setLocation(originalLocation);
    };

    const context = canvasRef.current?.getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
    let animationFrameId: number;
    const render = () => {
      const predictedEmotion = drawOnCanvas(
        state,
        context,
        webcamRef?.current?.video as CanvasImageSource,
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
  }, [boundingBox]);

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

  const trackMeaningfulSession = () => {
    if (!meaningfulSession) {
      ReactGA.event({
        action: 'Session Meaningful',
        category: 'Session',
      });
      setMeaningfulSession(true);
    }
  };

  return (
    <Styled.Container onClick={trackMeaningfulSession}>
      <Styled.ChupBot>
        <Styled.ChupBotHead style={{ left: location.x, top: location.y }}>{getEmotion(emotion)}</Styled.ChupBotHead>
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          className='canvas'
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
