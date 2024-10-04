import { createContext, useContext } from 'react';

import { NormalizedRect } from '@mediapipe/face_detection';

interface IFaceDetectionContext {
  webcamRef: any;
  boundingBox: NormalizedRect[];
}

const FaceDetectionContext = createContext<IFaceDetectionContext | undefined>(undefined);

export const useFaceDetectionContext = () => {
  const context = useContext(FaceDetectionContext);
  if (context === undefined) {
    throw new Error('useFaceDetectionContext must be used within a FaceDetectionProvider');
  }
  return context;
};

export default FaceDetectionContext;
