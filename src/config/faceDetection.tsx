import { IFaceDetectionOptions } from 'react-use-face-detection';

import { Camera } from '@mediapipe/camera_utils';
import FaceDetection from '@mediapipe/face_detection';

type IFaceDetectionCamera = {
  mediaSrc: HTMLVideoElement;
  onFrame: () => Promise<void> | null;
  width: number | undefined;
  height: number | undefined;
};

const locateFaceDetectionFile = (file: string): string =>
  `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${file}`;

const FACE_DETECTION_PROPS: IFaceDetectionOptions = {
  camera: ({ mediaSrc, onFrame, width, height }: IFaceDetectionCamera) =>
    new Camera(mediaSrc, {
      height,
      onFrame,
      width,
    }),
  faceDetection: new FaceDetection.FaceDetection({
    locateFile: (file) => locateFaceDetectionFile(file),
  }),
  faceDetectionOptions: {
    model: 'short',
  },
};

export { FACE_DETECTION_PROPS };
