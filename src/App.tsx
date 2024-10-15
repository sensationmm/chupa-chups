import { useEffect } from 'react';
import ReactGA from 'react-ga4';
import { Outlet, useLocation } from 'react-router-dom';

import { ReactComponent as IconWifiOff } from 'src/assets/images/icon-wifiOff.svg';

import * as Styled from './App.styles';
import Camera from './components/Camera/Camera';
import { AnalyticsProvider } from './providers/AnalyticsProvider';
import { FaceDetectionProvider } from './providers/FaceDetectionProvider';
import { TimeoutProvider } from './providers/TimeoutProvider';
import useNetworkStatus from './utils/useNetworkStatus';

function App() {
  const location = useLocation();
  const { isOnline } = useNetworkStatus();

  useEffect(() => {
    ReactGA.initialize('G-BJ9WRB2PZ4');
  }, []);

  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: location.pathname });
  }, [location.pathname]);

  return (
    <>
      <Styled.GlobalStyles />
      <AnalyticsProvider>
        <TimeoutProvider>
          <Styled.Wrapper>
            <FaceDetectionProvider>
              <Camera /> {/* TODO: load this only on required photobooth pages */}
              <Outlet />
              {!isOnline && (
                <Styled.WifiIndicator>
                  <IconWifiOff />
                </Styled.WifiIndicator>
              )}
            </FaceDetectionProvider>
          </Styled.Wrapper>
        </TimeoutProvider>
      </AnalyticsProvider>
    </>
  );
}

export default App;
