import * as tf from '@tensorflow/tfjs';

const loadModel = async (link: string, setState: Function, state: any) => {
  try {
    setState({
      ...state,
      isModelSet: true,
      model: await tf.loadLayersModel(link),
    });
  } catch (err) {
    console.log("couldn't load model : ", err);
  }
};

export { loadModel };
