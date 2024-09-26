import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Popup from '../components/Popup/Popup';

type ITimeoutProvider = {
  children: JSX.Element;
};

const exemptedRoutes = ['/'];

export function TimeoutProvider({ children }: ITimeoutProvider) {
  const navigate = useNavigate();
  const location = useLocation();
  const idleRef = useRef<NodeJS.Timeout>();
  const [stillThereCountdown, setStillThereCountdown] = useState<number>(10);
  const [showIdleModal, setShowIdleModal] = useState<boolean>(false);
  const stillThereTimeout = useRef<NodeJS.Timeout>();

  const clearIdle = () => {
    clearTimeout(stillThereTimeout.current);
    setStillThereCountdown(10);
    setShowIdleModal(false);
  };

  useEffect(() => {
    if (exemptedRoutes.includes(location.pathname)) return;

    const handleWindowEvents = () => {
      clearTimeout(idleRef.current);

      idleRef.current = setTimeout(() => {
        // setShowIdleModal(true);
      }, 30000);
    };

    // listen for specific window events to ensure user is still active
    window.addEventListener('click', handleWindowEvents);

    handleWindowEvents();

    return () => {
      window.removeEventListener('click', handleWindowEvents);
    };
  }, [navigate, location.pathname]);

  useEffect(() => {
    if (showIdleModal && stillThereCountdown > 0) {
      stillThereTimeout.current = setTimeout(() => setStillThereCountdown(stillThereCountdown - 1), 1000);
    }
  }, [stillThereCountdown, showIdleModal]);

  useEffect(() => {
    if (stillThereCountdown === 0) {
      clearIdle();
      navigate('/');
    }
  }, [navigate, stillThereCountdown]);

  return (
    <>
      {children}

      {showIdleModal && (
        <Popup
          title={
            <>
              Still <em>There</em>?
            </>
          }
          actionPrimary={clearIdle}
          labelPrimary="I'm still here"
        >
          <p>
            Session will timeout in <br />
            <strong>{stillThereCountdown} seconds...</strong>
          </p>
        </Popup>
      )}
    </>
  );
}
