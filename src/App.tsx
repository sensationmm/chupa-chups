import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import * as Styled from './App.styles';
import Attractor from './views/Attractor';
import Main from './views/Main';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Attractor,
  },
  {
    path: '/main',
    Component: Main,
  },
]);

function App() {
  return (
    <>
      <Styled.GlobalStyles />
      <Styled.Wrapper>
        <RouterProvider router={router} />
      </Styled.Wrapper>
    </>
  );
}

export default App;
