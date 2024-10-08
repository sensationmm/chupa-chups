import styled from 'styled-components';

import palette from 'src/colors';

import { IBubbleSpeech, IBubbleType } from './Bubble';

export const Container = styled.div<{
  type: IBubbleType;
  highlighted: 'true' | 'false';
  paddingsmall: 'true' | 'false';
  centered: 'true' | 'false';
  align: IBubbleSpeech;
}>`
  border-radius: 45px;
  justify-self: flex-end;
  padding: ${(props) => (props.paddingsmall === 'true' ? '20px' : '45px 40px 25px 40px')};
  box-shadow: 10px 10px 0px ${palette.primary.contrast};
  color: ${(props) =>
    props.type === 'grey' ? palette.grey.dark : props.type === 'yellow' ? palette.primary.main : '#fff'};
  text-align: ${(props) => (props.centered === 'true' ? 'center' : props.align === 'right' ? 'right' : 'left')};
  background: ${(props) => {
    return `${
      props.type === 'grey'
        ? palette.grey.regular
        : props.type === 'yellow'
          ? palette.secondary.main
          : props.type === 'orange'
            ? palette.highlight
            : palette.primary.main
    } ${
      props.highlighted === 'true'
        ? `linear-gradient(180deg, ${
            props.type === 'grey'
              ? palette.grey.light
              : props.type === 'yellow'
                ? palette.secondary.light
                : palette.primary.light
          } 0%, transparent 20%)`
        : ''
    }`;
  }};

  > svg {
    width: 100%;
    display: block;
  }
`;

export const Speech = styled.div<{ type: IBubbleSpeech }>`
  position: absolute;
  bottom: -60px;
  left: ${(props) => (props.type === 'left' ? 0 : 'auto')};
  right: ${(props) => (props.type === 'right' ? 0 : 'auto')};
  transform: ${(props) => (props.type === 'right' ? 'scaleX(-1)' : '')};
`;
