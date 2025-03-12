import { useEffect } from 'react';
import ReactGA from 'react-ga4';
import { Outlet, useLocation } from 'react-router-dom';

import Smile321 from 'src/assets/images/3-2-1.png';
import Dinosaur from 'src/assets/images/avatar-dinosaur.png';
import Elephant from 'src/assets/images/avatar-elephant.png';
import Tiger from 'src/assets/images/avatar-tiger.png';
import BadgeHola from 'src/assets/images/badges/HOLA.png';
import BadgeLogo from 'src/assets/images/badges/LOGO.png';
import BadgeLollipop from 'src/assets/images/badges/LOLLIPOP.png';
import BadgeOK from 'src/assets/images/badges/OK.png';
import BadgeSparkles from 'src/assets/images/badges/SPARKLES.png';
import BadgeSpeechBubble from 'src/assets/images/badges/SPEECH-BUBBLE.png';
import BadgeThumbsUp from 'src/assets/images/badges/THUMBS-UP.png';
import BadgeWatermelon from 'src/assets/images/badges/WATERMELON.png';
import Background1 from 'src/assets/images/BG1.jpg';
import Background2 from 'src/assets/images/BG2.jpg';
import Background3 from 'src/assets/images/BG3.jpg';
import ChatBot from 'src/assets/images/chat-bot.png';
import ChupaChupsLogo from 'src/assets/images/chupa-chups-logo.svg';
import EarLeftDinosaur from 'src/assets/images/filters/ear-left-dinosaur.png';
import EarLeftElephant from 'src/assets/images/filters/ear-left-elephant.png';
import EarRightDinosaur from 'src/assets/images/filters/ear-right-dinosaur.png';
import EarRightElephant from 'src/assets/images/filters/ear-right-elephant.png';
import HeadDinosaur from 'src/assets/images/filters/head-dinosaur.png';
import HeadElephant from 'src/assets/images/filters/head-elephant.png';
import HeadTiger from 'src/assets/images/filters/head-tiger.png';
import JawDinosaur from 'src/assets/images/filters/jaw-dinosaur.png';
import JawTiger from 'src/assets/images/filters/jaw-tiger.png';
import SnoutDinosaur from 'src/assets/images/filters/snout-dinosaur.png';
import SnoutElephant from 'src/assets/images/filters/snout-elephant.png';
import SnoutTiger from 'src/assets/images/filters/snout-tiger.png';
import GameCards from 'src/assets/images/game-cards.jpg';
import GamePacman from 'src/assets/images/game-pacman.jpg';
import HandIcon from 'src/assets/images/hand2.png';
import { ReactComponent as IconWifiOff } from 'src/assets/images/icon-wifiOff.svg';
import LetsPlay from 'src/assets/images/lets-play.png';
import OurStory from 'src/assets/images/our-story.png';
import PhotoBoothCover from 'src/assets/images/photo-booth.png';
import Slide1Arrow from 'src/assets/images/timeline/slide1-arrow.png';
import Slide1ChupaHead from 'src/assets/images/timeline/slide1-chupa.png';
import Slide1Frame from 'src/assets/images/timeline/slide1-frame.png';
import Slide2Chups from 'src/assets/images/timeline/slide2-chups.png';
import Slide2OK from 'src/assets/images/timeline/slide2-ok.png';
import Slide3Record from 'src/assets/images/timeline/slide3-record.png';
import Slide3Stars from 'src/assets/images/timeline/slide3-stars.png';
import Slide4Lollies from 'src/assets/images/timeline/slide4-lollies.png';
import Slide4Tongue from 'src/assets/images/timeline/slide4-tongue.png';
import Slide5Award from 'src/assets/images/timeline/slide5-award.png';
import Slide5Chupa from 'src/assets/images/timeline/slide5-chupa.png';
import Slide5Lemon from 'src/assets/images/timeline/slide5-lemon.png';
import Slide6Logo from 'src/assets/images/timeline/slide6-logo.png';
import Slide6Lolly from 'src/assets/images/timeline/slide6-lolly.png';
import Slide7Bomb from 'src/assets/images/timeline/slide7-bomb.png';
import Slide7Flag from 'src/assets/images/timeline/slide7-flag.png';
import Slide7Point from 'src/assets/images/timeline/slide7-point.png';
import Slide8HelloKitty from 'src/assets/images/timeline/slide8-hellokitty.png';
import Slide8Strawberry from 'src/assets/images/timeline/slide8-strawberry.png';
import Slide9Chupa from 'src/assets/images/timeline/slide9-chupa.png';
import Slide9Label from 'src/assets/images/timeline/slide9-label.png';
import Slide10Magazine from 'src/assets/images/timeline/slide10-magazine.png';
import Slide11Globe from 'src/assets/images/timeline/slide11-globe.png';
import Slide11Thumb from 'src/assets/images/timeline/slide11-thumb.png';
import Slide12Arrow from 'src/assets/images/timeline/slide12-arrow.png';
import Slide12Photo from 'src/assets/images/timeline/slide12-photo.png';
import Slide13Photo from 'src/assets/images/timeline/slide13-photo.png';
import Slide14Fruit from 'src/assets/images/timeline/slide14-fruit.png';
import Slide14Photo from 'src/assets/images/timeline/slide14-photo.png';
import Slide15Book from 'src/assets/images/timeline/slide15-book.png';
import Slide15Logo from 'src/assets/images/timeline/slide15-logo.png';
import Slide16Chupa from 'src/assets/images/timeline/slide16-chupa.png';
import Slide16Logo from 'src/assets/images/timeline/slide16-logo.png';
import Slide17Chupa from 'src/assets/images/timeline/slide17-chupa.png';
import Slide17Doll from 'src/assets/images/timeline/slide17-doll.png';
import Slide17Hand from 'src/assets/images/timeline/slide17-hand.png';
import Slide18Chupa from 'src/assets/images/timeline/slide18-chupa.png';
import Slide18Logo from 'src/assets/images/timeline/slide18-logo.png';
import Slide19Ad from 'src/assets/images/timeline/slide19-ad.png';
import Slide20Ad from 'src/assets/images/timeline/slide20-ad.png';
import Slide21Logo from 'src/assets/images/timeline/slide21-logo.png';

import * as Styled from './App.styles';
import Camera from './components/Camera/Camera';
import Loader from './components/Loader/Loader';
import { AnalyticsProvider } from './providers/AnalyticsProvider';
import { FaceDetectionProvider } from './providers/FaceDetectionProvider';
import { OnlineProvider } from './providers/OnlineProvider';
import { TimeoutProvider } from './providers/TimeoutProvider';
import { sanitizePageName } from './utils/analytics';
import useImagePreloader from './utils/useImagePreloader';
import useNetworkStatus from './utils/useNetworkStatus';

const preloadList = [
  ChupaChupsLogo,
  Smile321,
  ChatBot,
  HandIcon,
  LetsPlay,
  OurStory,
  PhotoBoothCover,
  Background1,
  Background2,
  Background3,
  Dinosaur,
  Elephant,
  Tiger,
  EarLeftDinosaur,
  EarLeftElephant,
  EarRightDinosaur,
  EarRightElephant,
  HeadDinosaur,
  HeadElephant,
  HeadTiger,
  JawDinosaur,
  JawTiger,
  SnoutDinosaur,
  SnoutElephant,
  SnoutTiger,
  BadgeHola,
  BadgeLogo,
  BadgeLollipop,
  BadgeOK,
  BadgeSparkles,
  BadgeSpeechBubble,
  BadgeThumbsUp,
  BadgeWatermelon,
  GameCards,
  GamePacman,
  Slide1Arrow,
  Slide1ChupaHead,
  Slide1Frame,
  Slide2Chups,
  Slide2OK,
  Slide3Record,
  Slide3Stars,
  Slide4Lollies,
  Slide4Tongue,
  Slide5Award,
  Slide5Chupa,
  Slide5Lemon,
  Slide6Logo,
  Slide6Lolly,
  Slide7Bomb,
  Slide7Flag,
  Slide7Point,
  Slide8HelloKitty,
  Slide8Strawberry,
  Slide9Chupa,
  Slide9Label,
  Slide10Magazine,
  Slide11Globe,
  Slide11Thumb,
  Slide12Arrow,
  Slide12Photo,
  Slide13Photo,
  Slide14Fruit,
  Slide14Photo,
  Slide15Book,
  Slide15Logo,
  Slide16Chupa,
  Slide16Logo,
  Slide17Chupa,
  Slide17Doll,
  Slide17Hand,
  Slide18Chupa,
  Slide18Logo,
  Slide19Ad,
  Slide20Ad,
  Slide21Logo,
];

function App() {
  const location = useLocation();
  const { isOnline } = useNetworkStatus();
  const { imagesPreloaded } = useImagePreloader(preloadList);

  useEffect(() => {
    ReactGA.initialize('G-BJ9WRB2PZ4');
  }, []);

  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page_title: sanitizePageName(location.pathname) });
  }, [location.pathname]);

  return (
    <>
      <Styled.GlobalStyles />
      <AnalyticsProvider>
        <TimeoutProvider>
          <Styled.Wrapper>
            <FaceDetectionProvider>
              <Camera /> {/* TODO: load this only on required photobooth pages */}
              {!imagesPreloaded && <Loader />}
              <OnlineProvider>
                <Outlet />
              </OnlineProvider>
              {!isOnline && (
                <Styled.WifiIndicator>
                  <IconWifiOff />
                </Styled.WifiIndicator>
              )}
            </FaceDetectionProvider>
          </Styled.Wrapper>
        </TimeoutProvider>
      </AnalyticsProvider>
    </>
  );
}

export default App;
