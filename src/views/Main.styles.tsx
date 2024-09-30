import styled, { keyframes } from 'styled-components';
import { webcamConstraints } from '../config/camera';

export const Container = styled.div`
  display: grid;
  grid-template-rows: 1fr 0.9fr;
  grid-row-gap: 120px;
  height: 100%;
`;

export const ChupBot = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  width: ${webcamConstraints.width}px;
  height: ${webcamConstraints.height}px;
`;

export const ChupBotHead = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  transform: translateX(-50%) translateY(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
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
