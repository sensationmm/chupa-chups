import * as Styled from './App.styles';
import { TimeoutProvider } from './providers/TimeoutProvider';
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <>
      <Styled.GlobalStyles />
      <TimeoutProvider>
        <Styled.Wrapper>
          <Outlet />
        </Styled.Wrapper>
      </TimeoutProvider>
    </>
  );
}

export default App;
