import { createContext, useContext } from 'react';
import Webcam from 'react-webcam';
import { NormalizedRect } from '@mediapipe/face_detection';

interface IFaceDetectionContext {
  webcamRef: React.LegacyRef<Webcam>;
  boundingBox: NormalizedRect[];
}

const FaceDetectionContext = createContext<IFaceDetectionContext | undefined>(undefined);

export const useFaceDetectionContext = () => {
  const context = useContext(FaceDetectionContext);
  if (context === undefined) {
    throw new Error('useFaceDetectionContext must be used within a FaceDetection');
  }
  return context;
};

export default FaceDetectionContext;
