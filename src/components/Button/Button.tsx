import { FC, MouseEvent } from 'react';

import * as Styled from './Button.styles';

export type IButtonType = 'primary' | 'secondary' | 'tertiary';

export type IButton = {
  type?: IButtonType;
  label: string;
  onClick: (e: MouseEvent<HTMLElement>) => void;
};

const Button: FC<IButton> = ({ label, type = 'primary', onClick }) => {
  return (
    <Styled.Container type={type} onClick={onClick}>
      {label}
    </Styled.Container>
  );
};

export default Button;
