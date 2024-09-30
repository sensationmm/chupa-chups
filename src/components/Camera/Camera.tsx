import { useFaceDetectionContext } from '../../context/FaceDetectionContext';
import Webcam from 'react-webcam';
import { webcamConstraints } from '../../config/camera';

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
