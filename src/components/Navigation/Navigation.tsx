import * as Styled from './Navigation.styles';

import { ReactComponent as IconFacts } from '../../assets/images/icon-facts.svg';
import { ReactComponent as IconGames } from '../../assets/images/icon-games.svg';
import { ReactComponent as IconPhotoBooth } from '../../assets/images/icon-photobooth.svg';
import { ReactComponent as LetsPlay } from '../../assets/images/lets-play.svg';
import { ReactComponent as OurStory } from '../../assets/images/our-story.svg';
import { ReactComponent as ChatBot } from '../../assets/images/chat-bot.svg';
import { ReactComponent as Smile321 } from '../../assets/images/3-2-1.svg';

import Bubble from '../Bubble/Bubble';
import { useNavigate } from 'react-router-dom';
import { CSSProperties, useEffect, useState } from 'react';

const Navigation = () => {
  const navigate = useNavigate();
  const [handAnimationStep, setHandAnimationStep] = useState<number>(1);

  const handRotations = ['140deg', '100deg', '50deg', '0deg'];
  const imageStyles: CSSProperties = { position: 'relative', right: 0, top: '-110px' };
  const image = [
    <ChatBot style={imageStyles} />,
    <Smile321 style={{ ...imageStyles, top: '-130px', right: '-20px' }} />,
    <LetsPlay style={{ ...imageStyles, top: '-120px' }} />,
    <OurStory style={imageStyles} />,
  ];
  const links = ['/main', '/photo-booth', '/games', '/facts'];

  useEffect(() => {
    const cycleInterval = setInterval(() => setHandAnimationStep((oldStep) => (oldStep < 3 ? oldStep + 1 : 0)), 2000);

    return () => {
      clearInterval(cycleInterval);
    };
  }, []);

  return (
    <Styled.Container>
      <Styled.NavItems>
        <Bubble paddingSmall>
          <IconPhotoBooth onClick={() => navigate(links[1])} />
        </Bubble>
        <Bubble paddingSmall>
          <IconGames onClick={() => navigate(links[2])} />
        </Bubble>
        <Bubble paddingSmall speech='left'>
          <IconFacts onClick={() => navigate(links[3])} />
        </Bubble>
      </Styled.NavItems>

      <Styled.IntroPanel>
        <Bubble type='yellow'>
          <div style={{ height: '120px' }} onClick={() => navigate(links[handAnimationStep])}>
            {image[handAnimationStep]}
          </div>
        </Bubble>

        <Bubble type='yellow' speech='right'>
          <div className='fontLight' style={{ fontSize: '150px', lineHeight: '150px' }}>
            Choose your
          </div>
          <span style={{ fontSize: '180px', lineHeight: '180px' }}>fun!</span>
        </Bubble>
        <Styled.Hand style={{ transform: `scale(80%) rotate(${handRotations[handAnimationStep]})` }} />
      </Styled.IntroPanel>
    </Styled.Container>
  );
};

export default Navigation;
