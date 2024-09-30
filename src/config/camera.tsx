export const webcamConstraints = {
  width: 850,
  height: 850,
  facingMode: 'user',
};

export const userMediaConstraints = {
  video: {
    width: { max: webcamConstraints.width },
    height: { max: webcamConstraints.height },
  },
};
