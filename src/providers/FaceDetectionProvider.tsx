import FaceDetectionContext from '../context/FaceDetectionContext';
import { useFaceDetection } from 'react-use-face-detection';
import { FACE_DETECTION_PROPS } from '../config/faceDetection';

export const FaceDetectionProvider: React.FC<{ children: any }> = ({ children }) => {
  const { webcamRef, boundingBox } = useFaceDetection(FACE_DETECTION_PROPS);

  return <FaceDetectionContext.Provider value={{ webcamRef, boundingBox }}>{children}</FaceDetectionContext.Provider>;
};
