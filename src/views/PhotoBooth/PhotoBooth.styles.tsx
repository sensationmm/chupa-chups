import styled, { keyframes } from 'styled-components';

import palette from 'src/colors';

import { canvasConstraints, webcamConstraints } from 'src/config/camera';

export const Container = styled.div`
  position: relative;
  width: 100%;
`;

export const Intro = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`;

export const Camera = styled.div`
  position: absolute;
  width: ${canvasConstraints.width}px;
  height: ${canvasConstraints.height}px;
  margin: 0 5%;
  display: block;
  border: 10px solid yellow;
  box-shadow: 10px 10px 0px ${palette.primary.contrast};
  z-index: 1;

  canvas {
    position: absolute;
    left: -${(webcamConstraints.width - canvasConstraints.width) / 2}px;
  }
`;

export const KanvaContainer = styled.div`
  position: absolute;
  display: block;
  width: ${canvasConstraints.width}px;
  height: ${canvasConstraints.height}px;
  overflow: hidden;
`;

export const Options = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-column-gap: 50px;
  justify-items: center;
  z-index: 2;
`;

export const Option = styled.div<{ selected: boolean }>`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  border: ${(props) =>
    props.selected ? `10px solid ${palette.secondary.main}` : `10px solid ${palette.primary.main}`};
  box-shadow: ${(props) => (props.selected ? `10px 10px 0px ${palette.primary.contrast}` : ``)};
  overflow: hidden;

  img {
    width: 200%;
    position: relative;
    left: 50%;
    top: 50%;
    transform: translateX(-50%) translateY(-50%);
  }
`;

export const OptionFilter = styled.div<{ selected: boolean }>`
  img {
    position: relative;
    z-index: 2;
  }

  &:after {
    content: '';
    width: 180px;
    height: 200px;
    background: ${(props) => (props.selected ? '#fff' : palette.primary.contrast)};
    position: absolute;
    top: 15px;
    left: 50px;
    border-radius: 50%;
    z-index: 1;
    transition: background linear 0.1s;
  }
`;

export const BadgesContainer = styled.div`
  position: relative;
  width: 100vw;
`;

export const ChupaIcon = styled.div`
  position: absolute;
  z-index: 10;
  top: -30px;
  right: -44px;
`;

export const Tagline = styled.h2`
  position: absolute;
  z-index: 10;
  width: 100%;
  bottom: 12px;
  text-align: center;
  font-size: 68px;
  font-weight: 400;
  letter-spacing: 0;
`;

export const CameraLoader = styled.div`
  position: absolute;
  z-index: 20;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Countdown = styled.div`
  font-size: 300px;
  width: 100%;
  text-align: center;
  display: flex;
`;

export const CountdownItem = styled.div<{ selected: boolean }>`
  margin: 0 40px;
  -webkit-text-stroke: ${(props) =>
    props.selected ? `10px ${palette.secondary.main}` : '10px white'}; /* width and color */
  color: ${(props) => (props.selected ? palette.secondary.main : palette.primary.main)};

  text-shadow: ${(props) => (props.selected ? `20px 20px 0px ${palette.primary.contrast}` : 'none')};
`;

const flashAnimation = keyframes`
  0%   { opacity: 1; top: 0 }
  90%   { opacity: 0; top: 0 }
  100%   { top: 100% }
`;

export const CameraFlash = styled.div`
  position: fixed;
  top: 100%;
  left: 0;
  z-index: 100;
  width: 100%;
  height: 100%;
  background: white;
  opacity: 0;
  animation: ${flashAnimation} 1s linear;
  animation-iteration-count: 1;
`;

export const LoadingQRCode = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  padding-top: 50px;
`;

export const ShowQRCode = styled.div`
  display: flex;
  align-self: center;
  justify-items: flex-start;
  align-items: center;
  padding-top: 50px;
  margin: 0 120px;

  h2 {
    display: inline;
    text-align: left;
    padding-left: 50px;
    font-size: 90px;
  }
`;

export const ShowQRCodeContainer = styled.div`
  p {
    font-size: 22px;
  }
`;

export const Mask = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const MaskInner = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  background: ${palette.primary.contrast};
  opacity: 0.7;
`;

export const FilterImage = styled.img`
  position: absolute;
  top: 0;
  opacity: 0;
`;
