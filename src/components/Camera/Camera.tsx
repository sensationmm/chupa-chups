import Webcam from 'react-webcam';

import { webcamConstraints } from 'src/config/camera';
import { useFaceDetectionContext } from 'src/context/FaceDetectionContext';

const Camera = () => {
  const { webcamRef } = useFaceDetectionContext();

  return (
    <Webcam
      audio={false}
      width={webcamConstraints.width}
      height={webcamConstraints.height}
      mirrored={true}
      ref={webcamRef}
      videoConstraints={webcamConstraints}
      style={{ display: 'none' }}
    />
  );
};

export default Camera;
