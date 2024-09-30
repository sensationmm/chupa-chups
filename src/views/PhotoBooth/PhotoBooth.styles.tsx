import styled from 'styled-components';
import palette from '../../colors';
import { webcamConstraints } from '../../config/camera';

export const Container = styled.div`
  position: relative;
  width: 100%;
`;

export const Camera = styled.div`
  position: absolute;
  width: ${webcamConstraints.width}px;
  height: ${webcamConstraints.height}px;
  margin: 0 5%;
  display: block;
  border: 10px solid yellow;
  box-shadow: 10px 10px 0px ${palette.primary.contrast};
`;

export const Options = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-column-gap: 50px;
  justify-items: center;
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
    width: 100%;
  }
`;

export const ChupaIcon = styled.div`
  position: absolute;
  z-index: 10;
  top: -30px;
  right: -60px;
`;

export const Tagline = styled.h2`
  position: absolute;
  z-index: 10;
  width: 100%;
  bottom: 0px;
  text-align: center;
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
