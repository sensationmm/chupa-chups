import { FC } from 'react';

import palette from 'src/colors';

import { ReactComponent as SpeechIcon } from 'src/assets/images/speech.svg';

import * as Styled from './Bubble.styles';

export type IBubbleType = 'grey' | 'yellow' | 'red' | 'orange';

export type IBubbleSpeech = 'none' | 'left' | 'right';

type IBubble = {
  type?: IBubbleType;
  speech?: IBubbleSpeech;
  hasHighlight?: boolean;
  children: any;
  paddingsmall?: boolean;
  centered?: boolean;
};

const Bubble: FC<IBubble> = ({
  type = 'grey',
  speech = 'none',
  hasHighlight = false,
  paddingsmall = false,
  centered = false,
  children,
}) => {
  return (
    <Styled.Container
      type={type}
      highlighted={hasHighlight ? 'true' : 'false'}
      paddingsmall={paddingsmall ? 'true' : 'false'}
      align={speech}
      centered={centered ? 'true' : 'false'}
    >
      {children}
      {speech !== 'none' && (
        <Styled.Speech type={speech}>
          <SpeechIcon
            style={{
              color:
                type === 'grey'
                  ? palette.grey.regular
                  : type === 'yellow'
                    ? palette.secondary.main
                    : type === 'orange'
                      ? palette.highlight
                      : palette.primary.main,
            }}
          />
        </Styled.Speech>
      )}
    </Styled.Container>
  );
};

export default Bubble;
