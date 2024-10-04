import { useEffect, useState } from 'react';

import { ReactComponent as ChupaDisgust } from 'src/assets/images/emotions/disgust.svg';
import { ReactComponent as ChupaFear } from 'src/assets/images/emotions/fear.svg';
import { ReactComponent as ChupaSad } from 'src/assets/images/emotions/sad.svg';

import * as Styled from './ChupBotFallback.styles';

const ChupaBotFallback = () => {
  const [emoji, setEmoji] = useState<number>(0);

  const emojis = [<ChupaDisgust key='emoji-disgust' />, <ChupaFear key='emoji-fear' />, <ChupaSad key='emoji-sad' />];

  useEffect(() => {
    const cycleInterval = setInterval(
      () => setEmoji((oldEmoji) => (oldEmoji + 1 < emojis.length ? oldEmoji + 1 : 0)),
      2000
    );

    return () => {
      clearInterval(cycleInterval);
    };
  }, [emojis.length]);

  return <Styled.Container>{emojis[emoji]}</Styled.Container>;
};

export default ChupaBotFallback;
