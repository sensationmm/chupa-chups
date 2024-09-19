import styled, { keyframes } from 'styled-components';

export const Container = styled.div`
  display: grid;
  grid-template-rows: 1fr 0.9fr;
  grid-row-gap: 120px;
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
  top: 47vh;
  left: 0;
  text-align: center;
  font-size: 40px;
  animation: ${pulseAnimation} 2s infinite;
`;

export const Navigation = styled.div``;
