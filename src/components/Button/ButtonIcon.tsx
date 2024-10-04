import { FC, MouseEvent } from 'react';

import * as Styled from './Button.styles';

export type IButtonType = 'primary' | 'secondary' | 'tertiary';

export type IButtonIcon = {
  type?: IButtonType;
  children: any;
  onClick: (e: MouseEvent<HTMLElement>) => void;
};

const ButtonIcon: FC<IButtonIcon> = ({ type = 'primary', onClick, children }) => {
  return (
    <Styled.ContainerRounded type={type} onClick={onClick}>
      {children}
    </Styled.ContainerRounded>
  );
};

export default ButtonIcon;
