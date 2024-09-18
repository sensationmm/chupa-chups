import { useEffect, useState } from 'react';
import { ReactComponent as ChupaDisgust } from '../../assets/images/emotions/disgust.svg';
import { ReactComponent as ChupaFear } from '../../assets/images/emotions/fear.svg';
import { ReactComponent as ChupaSad } from '../../assets/images/emotions/sad.svg';

const ChupaBotFallback = () => {
  const [emoji, setEmoji] = useState<number>(0);

  const emojis = [<ChupaDisgust />, <ChupaFear />, <ChupaSad />];

  useEffect(() => {
    const cycleInterval = setInterval(
      () => setEmoji((oldEmoji) => (oldEmoji + 1 < emojis.length ? oldEmoji + 1 : 0)),
      2000
    );

    return () => {
      clearInterval(cycleInterval);
    };
  }, [emojis.length]);

  return emojis[emoji];
};

export default ChupaBotFallback;
