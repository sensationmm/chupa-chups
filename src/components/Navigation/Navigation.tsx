import { CSSProperties, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Bubble from 'src/components/Bubble/Bubble';

import Smile321 from 'src/assets/images/3-2-1.png';
import ChatBot from 'src/assets/images/chat-bot.png';
import HandIcon from 'src/assets/images/hand2.png';
import { ReactComponent as IconFacts } from 'src/assets/images/icon-facts.svg';
import { ReactComponent as IconGames } from 'src/assets/images/icon-games.svg';
import { ReactComponent as IconPhotoBooth } from 'src/assets/images/icon-photobooth.svg';
import LetsPlay from 'src/assets/images/lets-play.png';
import OurStory from 'src/assets/images/our-story.png';

import * as Styled from './Navigation.styles';

const Navigation = () => {
  const navigate = useNavigate();
  const [handAnimationStep, setHandAnimationStep] = useState<number>(1);

  const handRotations = ['140deg', '100deg', '50deg', '0deg'];
  const imageStyles: CSSProperties = { position: 'relative', right: 0, top: '-110px' };
  const image = [
    { key: 'nav-chupbot', src: ChatBot, style: imageStyles },
    { key: 'nav-photo-booth', src: Smile321, style: { ...imageStyles, right: '-20px', top: '-130px' } },
    { key: 'nav-games', src: LetsPlay, style: { ...imageStyles, top: '-120px' } },
    { key: 'navi-facts', src: OurStory, style: imageStyles },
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
        <Bubble paddingsmall centered>
          <IconPhotoBooth onClick={() => navigate(links[1])} style={{ display: 'block' }} />
        </Bubble>
        <Bubble paddingsmall>
          <IconGames onClick={() => navigate(links[2])} />
        </Bubble>
        <Bubble paddingsmall speech='left'>
          <IconFacts onClick={() => navigate(links[3])} />
        </Bubble>
      </Styled.NavItems>

      <Styled.IntroPanel>
        <Bubble type='yellow'>
          <div style={{ height: '120px' }} onClick={() => navigate(links[handAnimationStep])}>
            {image.map((img, count) => (
              <img
                key={img.key}
                src={img.src}
                style={{ ...img.style, display: count === handAnimationStep ? 'block' : 'none' }}
              />
            ))}
          </div>
        </Bubble>

        <Bubble type='yellow' speech='right'>
          <div className='fontLight' style={{ fontSize: '150px', lineHeight: '150px' }}>
            Pick your
          </div>
          <span style={{ fontSize: '180px', lineHeight: '180px' }}>fun!</span>
        </Bubble>
        <Styled.Hand src={HandIcon} style={{ transform: `scale(80%) rotate(${handRotations[handAnimationStep]})` }} />
      </Styled.IntroPanel>
    </Styled.Container>
  );
};

export default Navigation;
