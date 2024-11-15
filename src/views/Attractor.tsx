import { MouseEvent, useState } from 'react';
import ReactGA from 'react-ga4';
import { useNavigate } from 'react-router-dom';

import { useAnalyticsContext } from 'src/context/AnalyticsContext';

import Popup from 'src/components/Popup/Popup';

import AttractorVideo from 'src/assets/videos/attractor.mp4';

import * as Styled from './Attractor.styles';

const Attractor = () => {
  const navigate = useNavigate();
  const [showVerification, setShowVerification] = useState<boolean>(false);

  const { setStartTime } = useAnalyticsContext();

  const declineVerification = (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setShowVerification(false);
  };

  const onStart = () => {
    ReactGA.send({ eventName: 'session_start', hitType: 'event' });
    setStartTime(Date.now());
    navigate('/main');
  };

  return (
    <Styled.Container onClick={() => setShowVerification(true)}>
      <Styled.Video width='1080' height='1920' autoPlay={true} loop={true} muted>
        <source src={AttractorVideo} type='video/mp4' />
      </Styled.Video>

      {showVerification && (
        <Popup
          title={
            <>
              Are you <em>14</em> years or older?
            </>
          }
          actionPrimary={onStart}
          actionSecondary={declineVerification}
        >
          <p>
            Curious why we ask this? Chupa Chups does not target children under the age of 14 in any marketing
            activities.
          </p>
        </Popup>
      )}
    </Styled.Container>
  );
};

export default Attractor;
