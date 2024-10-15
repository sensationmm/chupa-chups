import { Outlet } from 'react-router-dom';

import * as Styled from './App.styles';
import Camera from './components/Camera/Camera';
import { FaceDetectionProvider } from './providers/FaceDetectionProvider';
import { TimeoutProvider } from './providers/TimeoutProvider';

function App() {
  const { isOnline } = useNetworkStatus();
  return (
    <>
      <Styled.GlobalStyles />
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
    </>
  );
}

export default App;
