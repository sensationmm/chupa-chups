import styled from 'styled-components';
import palette from '../../colors';

export const Container = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: ${palette.primary.main};
`;

export const Popup = styled.div`
  position: absolute;
  width: 759px;
  padding: 80px 100px 60px 100px;
  top: 50%;
  left: 50%;
  transform: translateX(-50%) translateY(-50%);
  background: ${palette.secondary.main};
  color: ${palette.primary.main};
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
