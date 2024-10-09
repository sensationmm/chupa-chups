import { MouseEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Popup from 'src/components/Popup/Popup';

import Attractor1 from 'src/assets/videos/attractor1.mp4';

import * as Styled from './Attractor.styles';

const Attractor = () => {
  const navigate = useNavigate();
  const [showVerification, setShowVerification] = useState<boolean>(false);

  const declineVerification = (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setShowVerification(false);
  };

  return (
    <Styled.Container onClick={() => setShowVerification(true)}>
      <Styled.Video width='1080' height='1920' autoPlay={true} loop={true} muted>
        <source src={Attractor1} type='video/mp4' />
      </Styled.Video>

      {showVerification && (
        <Popup
          title={
            <>
              Are you <em>13</em> years or older?
            </>
          }
          actionPrimary={() => navigate('/main')}
          actionSecondary={declineVerification}
        >
          <p>
            Curious why we ask this? Chupa Chups does not target children under the age of 13 in any marketing
            activities.
          </p>
        </Popup>
      )}
    </Styled.Container>
  );
};

export default Attractor;
