import styled from 'styled-components';

export const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 3fr;
  grid-column-gap: 100px;
`;

export const IntroPanel = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  grid-row-gap: 50px;
`;

export const NavItems = styled.div`
  position: relative;
  z-index: 1;
  position: relative;

  > div {
    margin-bottom: 20px;
  }

  svg {
    width: 100%;
  }
`;

export const Hand = styled.img`
  position: absolute;
  left: -120px;
  top: 150px;
  transition: transform ease-in-out 0.2s;
`;
