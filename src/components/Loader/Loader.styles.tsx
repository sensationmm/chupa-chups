import styled from 'styled-components';

import palette from 'src/colors';

export const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: ${palette.primary.main};
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000000;
`;
