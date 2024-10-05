import { FC } from 'react';
import ReactQRCode from 'react-qr-code';

import * as Styled from './QRCode.styles';

type IQRCode = {
  url: string;
  size?: number;
};

const QRCode: FC<IQRCode> = ({ url, size = 150 }) => {
  return (
    <Styled.Container>
      Scan Me
      <Styled.InnerContainer>
        <ReactQRCode id='qr-code' size={size} value={url} viewBox={`0 0 150 150`} />
      </Styled.InnerContainer>
    </Styled.Container>
  );
};

export default QRCode;
