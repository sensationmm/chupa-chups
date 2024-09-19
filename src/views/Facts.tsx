import { useNavigate } from 'react-router-dom';
import { ReactComponent as IconFacts } from '../assets/images/icon-facts.svg';

const Facts = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <br />
      <IconFacts />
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

export default Facts;
