import { FC } from 'react';
import * as Styled from './Bubble.styles';
import { ReactComponent as SpeechIcon } from '../../assets/images/speech.svg';
import palette from '../../colors';

export type IBubbleType = 'grey' | 'yellow' | 'red';

export type IBubbleSpeech = 'none' | 'left' | 'right';

type IBubble = {
  type?: IBubbleType;
  speech?: IBubbleSpeech;
  hasHighlight?: boolean;
  children: any;
  paddingSmall?: boolean;
};

const Bubble: FC<IBubble> = ({
  type = 'grey',
  speech = 'none',
  hasHighlight = false,
  paddingSmall = false,
  children,
}) => {
  return (
    <Styled.Container type={type} highlight={hasHighlight} paddingSmall={paddingSmall} align={speech}>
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
                  : palette.primary.main,
            }}
          />
        </Styled.Speech>
      )}
    </Styled.Container>
  );
};

export default Bubble;
