import styled from 'styled-components';

export const Container = styled.div`
  display: grid;
  width: 100%;
  height: 100%;
  flex-direction: column;
  align-items: center;
  grid-template-rows: 150px 1fr 150px;
  grid-row-gap: 50px;
`;

export const Header = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-column-gap: 150px;
  justify-content: center;
  justify-items: center;
  align-items: center;
  align-content: center;
`;

export const Content = styled.div`
  position: relative;
  display: block;
  align-self: flex-start;
  height: 100%;
`;

export const Actions = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 2fr 5fr;
  grid-column-gap: 80px;

  div:nth-of-type(n + 1) {
    justify-items: flex-end;
  }
`;
