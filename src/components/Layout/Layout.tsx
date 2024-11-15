import { FC, FunctionComponent, SVGProps, useEffect, useState } from 'react';
import ReactGA from 'react-ga4';
import { useNavigate } from 'react-router-dom';

import Button from 'src/components/Button/Button';
import ButtonIcon from 'src/components/Button/ButtonIcon';
import Popup from 'src/components/Popup/Popup';
import PrivacyPolicy from 'src/components/PrivacyPolicy/PrivacyPolicy';

import { ReactComponent as IconHome } from 'src/assets/images/icon-home.svg';
import { ReactComponent as IconInfo } from 'src/assets/images/icon-info.svg';

import * as Styled from './Layout.styles';

type ILayout = {
  Icon: FunctionComponent<SVGProps<SVGSVGElement> & { title?: string | undefined }>;
  children: any;
  labelPrimary?: string;
  actionPrimary?: () => void;
  actionSecondary?: () => void;
  hideHeader?: boolean;
  actionPrimaryOverride?: JSX.Element;
  title?: string;
};

const Layout: FC<ILayout> = ({
  Icon,
  labelPrimary = 'Next',
  actionPrimary,
  actionSecondary,
  hideHeader = false,
  actionPrimaryOverride,
  title,
  children,
}) => {
  const navigate = useNavigate();
  const [showPrivacy, setShowPrivacy] = useState<boolean>(false);
  const [exitConfirm, setExitConfirm] = useState<boolean>(false);

  const onExit = () => {
    ReactGA.event({
      action: `Back to Home`,
      category: 'Navigation',
    });
    navigate('/main');
  };

  useEffect(() => {
    showPrivacy &&
      ReactGA.event({
        action: `Show Privacy Policay`,
        category: 'Navigation',
      });
  }, [showPrivacy]);

  return (
    <Styled.Container>
      <Styled.Header style={{ opacity: hideHeader ? 0 : 1 }}>
        <ButtonIcon type='tertiary' onClick={() => setShowPrivacy(true)}>
          <IconInfo />
        </ButtonIcon>
        <Icon />
        <ButtonIcon type='tertiary' onClick={() => setExitConfirm(true)}>
          <IconHome />
        </ButtonIcon>
      </Styled.Header>

      <Styled.Content>{children}</Styled.Content>

      {(actionPrimary || actionSecondary) && (
        <Styled.Actions style={{ opacity: hideHeader ? 0 : 1 }} $hastitle={title || ''}>
          {actionSecondary && (
            <div>
              <Button type='tertiary' label='<<<' onClick={!hideHeader ? actionSecondary : () => null} />
            </div>
          )}
          {title && <Styled.ActionsTitle>{title}</Styled.ActionsTitle>}
          {actionPrimary && !actionPrimaryOverride && (
            <div>
              <Button type='primary' label={labelPrimary} onClick={!hideHeader ? actionPrimary : () => null} />
            </div>
          )}
          {actionPrimaryOverride}
        </Styled.Actions>
      )}

      {showPrivacy && (
        <Popup
          title={
            <>
              Privacy <em>Policy</em>
            </>
          }
          labelPrimary='Close'
          actionPrimary={() => setShowPrivacy(false)}
          showLogo={false}
          type='secondary'
        >
          <PrivacyPolicy />
        </Popup>
      )}

      {exitConfirm && (
        <Popup title={<em>Exit?</em>} actionPrimary={onExit} actionSecondary={() => setExitConfirm(false)}>
          <p>
            Do you want to return to the <strong>Home Screen?</strong>
          </p>
        </Popup>
      )}
    </Styled.Container>
  );
};

export default Layout;
