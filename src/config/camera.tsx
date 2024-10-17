export const webcamConstraints = {
  facingMode: 'user',
  height: 850,
  width: 1200,
};

export const canvasConstraints = {
  height: 850,
  width: 850,
};

export const webcamToCanvasConversion = webcamConstraints.width / canvasConstraints.width;
