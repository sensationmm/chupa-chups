import styled, { createGlobalStyle } from 'styled-components';

import palette from 'src/colors';

import { pulseAnimation } from 'src/views/Main.styles';

export const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: 'ChampionBantamweight';
    font-weight: normal;
    font-style: normal;
    font-display: swap;
    src: url('fonts/ChampionHTF-Bantamweight.woff2') format('woff2');
  }

  @font-face {
    font-family: 'ChampionHeavyweight';
    font-weight: normal;
    font-style: normal;
    font-display: swap;
    src: url('fonts/ChampionHTF-Heavyweight.woff2') format('woff2');
  }

  html,
  body {
    padding: 0;
    margin: 0;
    font-family: 'ChampionHeavyweight';
    font-weight: normal;
    font-style: normal;
    font-display: swap;
    font-size: 67px;
    color: #fff;
    text-transform: uppercase;
  }

  em {
    font-style: normal;
    font-family: 'ChampionHeavyweight';
  }

  button {
    font-family: 'ChampionHeavyweight';
    font-size: 67px;
    text-transform: uppercase;
  }

  svg {
    text-transform: none;
  }

  .fontLight {
    font-family: 'ChampionBantamweight';
  }

  h1, h2 {
    font-family: 'ChampionBantamweight';
    text-align: center;
    margin: 0;
    text-shadow: 10px 10px 0px ${palette.primary.contrast};
    letter-spacing: 5px;

    em {
      color: ${palette.secondary.main};
    }
  }

  h1 {
    font-size: 120px;
  }

  h2 {
    font-size: 90px;
  }

  p {
    font-family: Helvetica, sans-serif;
    text-transform: none;
    font-size: 50px;
    text-align: center;

    &.small {
      font-size: 24px;
      text-align: left;
    }

    &.bold {
      font-weight: bold;
    }
  }

  div {
    position: relative;
  }
`;

export const Wrapper = styled.main`
  background: linear-gradient(to bottom, ${palette.primary.main} 0%, ${palette.primary.main} 100%);
  padding: 70px;
  width: calc(100vw - 140px);
  height: calc(100vh - 140px);
`;

export const WifiIndicator = styled.div`
  position: fixed;
  bottom: 20px;
  left: 0;
  height: 20px;
  width: 100%;
  align-items: center;
  justify-content: center;
  display: flex;
  animation: ${pulseAnimation} 2s infinite;
`;
