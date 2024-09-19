import { useNavigate } from 'react-router-dom';
import { ReactComponent as IconPhotoBooth } from '../assets/images/icon-photobooth.svg';

const PhotoBooth = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <br />
      <IconPhotoBooth />
      <br />
      Coming Soon
      <br />
      <br />
      <div style={{ cursor: 'pointer', fontSize: '30px' }} onClick={() => navigate('/main')}>
        &lt; &nbsp;&nbsp;Back to Main
      </div>
    </div>
  );
};

export default PhotoBooth;
