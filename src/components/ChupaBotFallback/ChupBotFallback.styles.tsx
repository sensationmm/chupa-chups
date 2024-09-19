import styled, { keyframes } from 'styled-components';

const shakeAnimation = keyframes`
  0%   { transform: rotate(0deg); }
  25%   { transform: rotate(-20deg); }
  75%   { transform: rotate(20deg); }
  100%   { transform: rotate(0deg); }
`;

export const Container = styled.div`
  width: 80%;
  animation: ${shakeAnimation} 2s linear infinite;
`;
