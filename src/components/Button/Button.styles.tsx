import styled from 'styled-components';
import palette from '../../colors';
import { IButtonType } from './Button';

export const Container = styled.button<{ type: IButtonType }>`
  background: ${(props) => (props.type === 'primary' ? palette.primary.main : palette.grey.regular)};
  color: ${(props) => (props.type === 'primary' ? '#fff' : palette.primary.main)};
  box-shadow: 10px 10px 0px ${palette.highlight};
  border-radius: 25px;
  border: 0;
  padding: 15px 65px 0 65px;
  min-width: ${(props) => (props.type === 'primary' ? '250px' : 'none')};
`;
