import FaceDetection from '@mediapipe/face_detection';
import { Camera } from '@mediapipe/camera_utils';
import { IFaceDetectionOptions } from 'react-use-face-detection';

type IFaceDetectionCamera = {
  mediaSrc: HTMLVideoElement;
  onFrame: () => Promise<void> | null;
  width: number | undefined;
  height: number | undefined;
};

const locateFaceDetectionFile = (file: string): string =>
  `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${file}`;

const FACE_DETECTION_PROPS: IFaceDetectionOptions = {
  faceDetectionOptions: {
    model: 'short',
    // minDetectionConfidence: 0.6,
  },
  faceDetection: new FaceDetection.FaceDetection({
    locateFile: (file) => locateFaceDetectionFile(file),
  }),
  camera: ({ mediaSrc, onFrame, width, height }: IFaceDetectionCamera) =>
    new Camera(mediaSrc, {
      onFrame,
      width,
      height,
    }),
};

export { FACE_DETECTION_PROPS };
