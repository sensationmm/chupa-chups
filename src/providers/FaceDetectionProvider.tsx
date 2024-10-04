import { useFaceDetection } from 'react-use-face-detection';

import { FACE_DETECTION_PROPS } from 'src/config/faceDetection';
import FaceDetectionContext from 'src/context/FaceDetectionContext';

export const FaceDetectionProvider: React.FC<{ children: any }> = ({ children }) => {
  const { webcamRef, boundingBox } = useFaceDetection(FACE_DETECTION_PROPS);

  return <FaceDetectionContext.Provider value={{ boundingBox, webcamRef }}>{children}</FaceDetectionContext.Provider>;
};
