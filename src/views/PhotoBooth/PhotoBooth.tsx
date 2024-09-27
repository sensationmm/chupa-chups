import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as IconPhotoBooth } from '../../assets/images/icon-photobooth.svg';
import Layout from '../../components/Layout/Layout';
import PhotoBoothCover from '../../assets/images/photo-booth.png';
import SelectBackground from './SelectBackground';

const PhotoBooth = () => {
  const navigate = useNavigate();
  const [stepNum, setStepNum] = useState<number>(0);

  const labels = ['Start', 'Continue'];

  const step = [<img src={PhotoBoothCover} alt='PhotoBooth' />, <SelectBackground />];

  return (
    <Layout
      Icon={IconPhotoBooth}
      labelPrimary={labels[stepNum]}
      actionPrimary={() => setStepNum(1)}
      actionSecondary={() => (stepNum !== 0 ? setStepNum(stepNum - 1) : navigate('/main'))}
    >
      {step[stepNum]}
    </Layout>
  );
};

export default PhotoBooth;
