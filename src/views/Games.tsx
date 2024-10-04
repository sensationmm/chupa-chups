import { useNavigate } from 'react-router-dom';

import { ReactComponent as IconGames } from 'src/assets/images/icon-games.svg';

const Games = () => {
  const navigate = useNavigate();

  return (
    <div style={{ alignItems: 'center', display: 'flex', flexDirection: 'column' }}>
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
