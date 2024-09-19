import styled from 'styled-components';
import { ReactComponent as HandIcon } from '../../assets/images/hand.svg';

export const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 3fr;
  grid-column-gap: 100px;
`;

export const IntroPanel = styled.div`
  display: grid;
  grid-row-gap: 50px;
`;

export const NavItems = styled.div`
  position: relative;

  > div {
    margin-bottom: 20px;
  }

  svg {
    width: 100%;
  }
`;

export const Hand = styled(HandIcon)`
  position: absolute;
  left: -180px;
  top: 120px;
  transition: transform ease-in-out 0.2s;
`;
