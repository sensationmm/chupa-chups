import { EMOTIONS, NO_MODEL } from 'src/config/emotionRecognizer';

import magnifyResults from './magnifyResults';
import { treatImg } from './tensorflowImages';

import * as tf from '@tensorflow/tfjs';

const _predictTensor = (
  state: any,
  model: {
    predict: (arg0: any) => {
      (): any;
      new (): any;
      dataSync: { (): Iterable<unknown> | ArrayLike<unknown>; new (): any };
    };
  },
  tfResizedImage: tf.Tensor<tf.Rank>
) => {
  if (state.isModelSet) {
    const predict = Array.from(model.predict(tfResizedImage).dataSync());
    tfResizedImage.dispose();
    return magnifyResults(EMOTIONS)(predict);
  } else {
    return NO_MODEL;
  }
};
const _predictImg = (emotionRecognizer: any, state: any, face: ImageData) =>
  _predictTensor(state, emotionRecognizer, treatImg(face));

const predict = (emotionRecognizer: string, state: any, face: ImageData) => {
  let prediction = '';
  tf.engine().startScope();
  tf.tidy(() => {
    prediction = _predictImg(emotionRecognizer, state, face);
  });
  // Check tensor memory leak stop
  tf.engine().endScope();
  return prediction;
};

export { predict };
