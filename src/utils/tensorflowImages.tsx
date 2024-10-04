import { PRED_RESIZE_SHAPE, RESIZE_SHAPE } from 'src/config/emotionRecognizer';

import * as tf from '@tensorflow/tfjs';

const _resizeImg = (img: tf.Tensor<tf.Rank>) =>
  tf.image.resizeBilinear(img as tf.Tensor3D, RESIZE_SHAPE).reshape(PRED_RESIZE_SHAPE);

const _convertImgToTensor = (
  img: tf.PixelData | ImageData | HTMLImageElement | HTMLCanvasElement | HTMLVideoElement | ImageBitmap
) => tf.browser.fromPixels(img, 3).expandDims(0);

const treatImg = (img: ImageData) => _resizeImg(_convertImgToTensor(img));

export { treatImg };
