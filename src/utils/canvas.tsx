import { EMOTION_PANEL_BG_COLOR, EMOTION_PANEL_COLOR, SIZE_EMOTION_PANEL } from 'src/config/canvas';

import { predict } from './tensorflowPredictions';

import { NormalizedRect } from '@mediapipe/face_detection';

const _getFace = (context: CanvasRenderingContext2D, boundingBox: NormalizedRect) => {
  const { x, y, width } = _getRectDim(boundingBox, context);
  const height = boundingBox.height * context.canvas.height;
  return context.getImageData(x, y, width, height);
};
const _setFillStyle = (context: CanvasRenderingContext2D, color: string) => (context.fillStyle = color);

const _getRectDim = (boundingBox: NormalizedRect, context: CanvasRenderingContext2D) => {
  const x = boundingBox.xCenter * context.canvas.width;
  const y = boundingBox.yCenter * context.canvas.height - SIZE_EMOTION_PANEL;
  const width = boundingBox.width * context.canvas.width;
  return { width, x, y };
};

const _drawPanel = (context: CanvasRenderingContext2D, boundingBox: NormalizedRect) => {
  const { x, y, width } = _getRectDim(boundingBox, context);
  context.fillRect(x, y, width, SIZE_EMOTION_PANEL);
};

const _setFont = (context: CanvasRenderingContext2D) => (context.font = SIZE_EMOTION_PANEL + 'px serif');

const _drawText = (context: CanvasRenderingContext2D, text: string, boundingBox: NormalizedRect) => {
  const { x, y, width } = _getRectDim(boundingBox, context);
  context.stroke();
  context.fillText(text, x, y + SIZE_EMOTION_PANEL, width);
};

const _drawEmotionPanel = (context: CanvasRenderingContext2D, boundingBox: NormalizedRect, prediction: string) => {
  _setFillStyle(context, EMOTION_PANEL_BG_COLOR);
  _drawPanel(context, boundingBox);
  _setFont(context);
  _setFillStyle(context, EMOTION_PANEL_COLOR);
  _drawText(context, prediction, boundingBox);
  return prediction;
};

const _isBoundingBoxPositive = (boundingBox: NormalizedRect) =>
  boundingBox.xCenter > 0 && boundingBox.yCenter > 0 && boundingBox.width > 0 && boundingBox.height > 0;

const _clearCanvas = (context: CanvasRenderingContext2D) =>
  context.clearRect(0, 0, context.canvas.width, context.canvas.height);

const _drawImage = (video: CanvasImageSource, context: CanvasRenderingContext2D) =>
  context.drawImage(video, 0, 0, context.canvas.width, context.canvas.height);

const _drawPrediction = (
  context: CanvasRenderingContext2D,
  bb: NormalizedRect,
  emotionRecognizer: string,
  state: any
) => _drawEmotionPanel(context, bb, predict(emotionRecognizer, state, _getFace(context, bb)));

const drawOnCanvas = (
  state: any,
  context: CanvasRenderingContext2D,
  video: CanvasImageSource,
  boundingBox: NormalizedRect[],
  emotionRecognizer: string
) => {
  _clearCanvas(context);
  _drawImage(video, context);
  for (const bb of boundingBox) {
    // recuperation of all values into boundingBox (coordinate of face)
    // _drawRect(context, bb);
    // recuperation of face only if boundingBox has valuable coordinates
    if (_isBoundingBoxPositive(bb) && state.isModelSet) {
      return _drawPrediction(context, bb, emotionRecognizer, state);
    }
  }
};

export default drawOnCanvas;
