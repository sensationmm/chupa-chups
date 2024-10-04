import styled from 'styled-components';

import palette from 'src/colors';

import { Container as Button } from 'src/components/Button/Button.styles';

import { IPopup } from './Popup';

export const Container = styled.div`
  position: fixed;
  z-index: 100;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: ${palette.primary.main};

  ${Button} {
    font-family: 'ChampionBantamweight';
    box-shadow: 10px 10px 0px ${palette.highlight};
    padding: 15px 65px 0 65px;
  }
`;

export const Popup = styled.div<{ type: IPopup['type'] }>`
  position: absolute;
  width: 759px;
  padding: 80px 100px 60px 100px;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  background: ${(props) => (props.type === 'primary' ? palette.secondary.main : palette.grey.regular)};
  color: ${(props) => (props.type === 'primary' ? palette.primary.main : palette.grey.dark)};
  border-radius: 25px;
  box-shadow: 20px 20px 0px ${palette.primary.contrast};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const Header = styled.div`
  font-family: 'ChampionBantamweight';
  letter-spacing: 2px;
  font-size: 100px;
`;

export const Content = styled.div`
  margin-bottom: 30px;
  max-height: 70vh;
  overflow: scroll;
`;

export const Actions = styled.div`
  display: flex;
  grid-column-gap: 80px;
  justify-content: center;
  align-items: center;
`;

export const Logo = styled.div`
  margin-top: 120px;
`;
