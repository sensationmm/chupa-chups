import styled from 'styled-components';

import palette from 'src/colors';

import { Container as BubbleContainer } from 'src/components/Bubble/Bubble.styles';

export const Container = styled.div`
  width: 100%;
  height: 100%;
  overflow-x: scroll;
  padding-top: 30px;
  position: fixed;
  left: 0;
  padding: 30px 70px;
`;

export const Content = styled.div`
  display: flex;
  position: absolute;
  padding-right: 100px;
`;

export const Panel = styled.div`
  position: relative;
  flex-shrink: 0;
  margin-right: 100px;

  ${BubbleContainer} {
    padding: 40px 60px;
  }

  h2 {
    color: ${palette.primary.main};
    text-shadow: none;
    font-size: 60px;
    font-family: 'ChampionHeavyweight';
    text-align: left;
  }

  p {
    font-size: 36px;
    text-align: left;
    color: ${palette.grey.dark};
  }

  span {
    display: block;
  }

  img {
    z-index: 2;
  }
`;

export const YearDashes = styled.div`
  position: fixed;
  width: 100%;
  left: 0;
  bottom: 140px;
  border-width: 10px 0 0 0;
  border-style: dotted;
  border-color: ${palette.primary.contrast};

  &:before {
    content: '';
    position: absolute;
    top: -10px;
    width: 100%;
    height: 30px;

    background: linear-gradient(
      to right,
      ${palette.primary.main},
      transparent 10%,
      transparent 90%,
      ${palette.primary.main} 100%
    );
  }
`;
