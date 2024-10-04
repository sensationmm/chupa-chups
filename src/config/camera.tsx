export const webcamConstraints = {
  facingMode: 'user',
  height: 850,
  width: 850,
};

export const userMediaConstraints = {
  video: {
    height: { max: webcamConstraints.height },
    width: { max: webcamConstraints.width },
  },
};
