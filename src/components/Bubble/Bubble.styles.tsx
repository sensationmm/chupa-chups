import styled from 'styled-components';
import palette from '../../colors';
import { IBubbleType } from './Bubble';

export const Container = styled.div<{ type: IBubbleType; highlight: boolean }>`
  background: ${(props) =>
      props.type === 'grey'
        ? palette.grey.regular
        : props.type === 'yellow'
        ? palette.secondary.main
        : palette.primary.main}
    ${(props) =>
      props.highlight
        ? `linear-gradient(180deg, ${
            props.type === 'grey'
              ? palette.grey.light
              : props.type === 'yellow'
              ? palette.secondary.light
              : palette.primary.light
          } 0%, transparent 20%)`
        : ''};
  border-radius: 45px;
  padding: 33px 100px 25px 100px;
  box-shadow: 10px 10px 0px ${palette.primary.contrast};
  color: ${(props) =>
    props.type === 'grey' ? palette.grey.dark : props.type === 'yellow' ? palette.primary.main : '#fff'};
`;

export const Speech = styled.div`
  position: absolute;
  bottom: -60px;
  left: 0;
`;
