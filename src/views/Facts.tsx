import { useNavigate } from 'react-router-dom';

import { ReactComponent as IconFacts } from 'src/assets/images/icon-facts.svg';

const Facts = () => {
  const navigate = useNavigate();

  return (
    <div style={{ alignItems: 'center', display: 'flex', flexDirection: 'column' }}>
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
