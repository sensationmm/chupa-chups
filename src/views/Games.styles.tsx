import styled from 'styled-components';

import palette from 'src/colors';

export const Container = styled.div`
  position: relative;
  width: calc(100% - 100px);
  height: calc(100% - 100px);
  display: grid;
  grid-template-rows: repeat(2, 1fr);
  grid-row-gap: 100px;
  padding: 50px;
`;

export const Game = styled.div`
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 20px 20px 0px ${palette.primary.contrast};

  img {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

export const PlayGame = styled.iframe`
  width: 100%;
  height: calc(100% - 100px);
  margin-top: 50px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 20px 20px 0px ${palette.primary.contrast};
  border: 0;
`;

export const QRCode = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
`;

export const ShowQRCode = styled.div`
  display: flex;
  align-self: flex-end;
  justify-self: flex-end;
  justify-items: flex-end;
  align-items: flex-end;

  h2 {
    display: inline;
    text-align: right;
    padding-left: 50px;
    font-size: 100px;
    line-height: 60px;
    width: 290px;

    em {
      font-size: 50px;
    }
  }
`;

export const CTA = styled.div`
  position: absolute;
  bottom: 30px;
  right: 40px;
`;
