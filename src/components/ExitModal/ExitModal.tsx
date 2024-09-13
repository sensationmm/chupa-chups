import { useNavigate } from 'react-router-dom';
import Popup from '../Popup/Popup';

const ExitModal = () => {
  const navigate = useNavigate();

  return (
    <Popup title={<em>Exit?</em>} actionPrimary={() => navigate('/')} actionSecondary={() => navigate('/')}>
      <p>
        Do you want to return to the <strong>Home Screen?</strong>
      </p>
    </Popup>
  );
};

export default ExitModal;
