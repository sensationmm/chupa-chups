import styled from 'styled-components';

import palette from 'src/colors';

import { IButtonType } from './Button';

export const Container = styled.button<{ type: IButtonType }>`
  background: ${(props) =>
    props.type === 'primary'
      ? palette.secondary.main
      : props.type === 'secondary'
        ? palette.primary.main
        : palette.grey.regular};
  color: ${(props) =>
    props.type === 'primary' ? palette.primary.main : props.type === 'secondary' ? '#fff' : palette.grey.dark};
  box-shadow: 10px 10px 0px ${palette.primary.contrast};
  border-radius: 25px;
  border: 0;
  padding: 35px 65px 20px 65px;
  min-width: ${(props) => (props.type === 'primary' ? '250px' : 'none')};
  width: 100%;
`;

export const ContainerRounded = styled(Container)`
  width: 150px;
  height: 150px;
  padding: 20px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
