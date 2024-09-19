import { useNavigate } from 'react-router-dom';
import Bubble from '../components/Bubble/Bubble';
import * as Styled from './Attractor.styles';
import Popup from '../components/Popup/Popup';
import { MouseEvent, useState } from 'react';

const Attractor = () => {
  const navigate = useNavigate();
  const [showVerification, setShowVerification] = useState<boolean>(false);

  const declineVerification = (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setShowVerification(false);
  };

  return (
    <Styled.Container onClick={() => setShowVerification(true)}>
      <Styled.Video>Videos coming soon</Styled.Video>
      <Styled.Cta>
        <Bubble type='grey' hasHighlight speech='left' centered>
          Touch to Start
        </Bubble>
      </Styled.Cta>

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
