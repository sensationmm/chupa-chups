import { useEffect, useState } from 'react';
import ReactGA from 'react-ga4';
import { useNavigate } from 'react-router-dom';

import GamesConfig from 'src/config/games.json';
import { useOnlineContext } from 'src/context/OnlineContext';

import Button from 'src/components/Button/Button';
import Layout from 'src/components/Layout/Layout';
import QRCode from 'src/components/QRCode/QRCode';

import GameCards from 'src/assets/images/game-cards.jpg';
import GamePacman from 'src/assets/images/game-pacman.jpg';
import { ReactComponent as IconGames } from 'src/assets/images/icon-games.svg';

import * as Styled from './Games.styles';

enum GameType {
  MEMORY_CARDS = 'MEMORY_CARDS',
  PACMAN = 'PACMAN',
}
const Games = () => {
  const navigate = useNavigate();
  const { isOnline } = useOnlineContext();

  const [showGame, setShowGame] = useState<GameType>(null!);

  const isGameScreen = showGame !== null;

  useEffect(() => {
    showGame !== null &&
      ReactGA.event({
        action: `${showGame} played`,
        category: 'Games',
      });
  }, [showGame]);

  const OfflineWarning = () => (
    <Styled.GameOffline>
      Experience Offline
      <br />
      Game Unavailable
      <br />
      Use QR Code to play
    </Styled.GameOffline>
  );

  return (
    <Layout
      Icon={IconGames}
      actionSecondary={() => (isGameScreen ? setShowGame(null!) : navigate('/main'))}
      actionPrimaryOverride={
        isGameScreen ? (
          <Styled.ShowQRCode>
            <QRCode url={GamesConfig[showGame]} size={100} />
            <h2>
              To play on <em>mobile</em>
            </h2>
          </Styled.ShowQRCode>
        ) : undefined
      }
    >
      {!isGameScreen ? (
        <Styled.Container>
          <Styled.Game>
            <img src={GameCards} />

            {!isOnline && <OfflineWarning />}

            <Styled.QRCode>
              <QRCode url={GamesConfig.MEMORY_CARDS} size={100} />
            </Styled.QRCode>

            <Styled.CTA>
              <Button label='Play' onClick={() => setShowGame(GameType.MEMORY_CARDS)} />
            </Styled.CTA>
          </Styled.Game>

          <Styled.Game>
            <img src={GamePacman} />

            <Styled.QRCode>
              <QRCode url={GamesConfig.PACMAN} size={100} />
            </Styled.QRCode>

            {!isOnline && <OfflineWarning />}

            <Styled.CTA>
              <Button label='Play' onClick={() => setShowGame(GameType.PACMAN)} />
            </Styled.CTA>
          </Styled.Game>
        </Styled.Container>
      ) : (
        <Styled.PlayGame src={GamesConfig[showGame]} />
      )}
    </Layout>
  );
};

export default Games;
