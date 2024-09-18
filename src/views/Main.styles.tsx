import styled, { keyframes } from 'styled-components';

export const Container = styled.div`
  display: grid;
  grid-template-rows: 1fr 0.8fr;
  grid-row-gap: 200px;
  height: 100%;
`;

export const ChupBot = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  svg {
    max-width: 100%;
  }
`;

const pulseAnimation = keyframes`
  0%   { opacity: 0; }
  40%  { opacity: 1; }
  60%  { opacity: 1; }
  100% { opacity: 0; }
`;

export const Warning = styled.div`
  position: fixed;
  width: 100vw;
  top: 50vh;
  left: 0;
  text-align: center;
  font-size: 30px;
  animation: ${pulseAnimation} 2s infinite;
`;

export const Navigation = styled.div`
  border: 1px solid green;
`;
