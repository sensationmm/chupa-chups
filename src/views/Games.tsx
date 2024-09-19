import { useNavigate } from 'react-router-dom';
import { ReactComponent as IconGames } from '../assets/images/icon-games.svg';

const Games = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <br />
      <IconGames />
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

export default Games;
