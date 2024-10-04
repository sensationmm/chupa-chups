import { FC, FunctionComponent, SVGProps, useState } from 'react';
import * as Styled from './Layout.styles';
import { ReactComponent as IconHome } from '../../assets/images/icon-home.svg';
import { ReactComponent as IconInfo } from '../../assets/images/icon-info.svg';
import Button from '../Button/Button';
import { useNavigate } from 'react-router-dom';
import ButtonIcon from '../Button/ButtonIcon';
import Popup from '../Popup/Popup';
import PrivacyPolicy from '../PrivacyPolicy/PrivacyPolicy';

type ILayout = {
  Icon: FunctionComponent<SVGProps<SVGSVGElement> & { title?: string | undefined }>;
  children: any;
  labelPrimary: string;
  actionPrimary: () => void;
  actionSecondary: () => void;
  hideHeader?: boolean;
};

const Layout: FC<ILayout> = ({ Icon, labelPrimary, actionPrimary, actionSecondary, hideHeader = false, children }) => {
  const navigate = useNavigate();
  const [showPrivacy, setShowPrivacy] = useState<boolean>(false);
  const [exitConfirm, setExitConfirm] = useState<boolean>(false);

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

      <Styled.Actions style={{ opacity: hideHeader ? 0 : 1 }}>
        <div>
          <Button type='tertiary' label='<<<' onClick={!hideHeader ? actionSecondary : () => {}} />
        </div>
        <div>
          <Button type='primary' label={labelPrimary} onClick={!hideHeader ? actionPrimary : () => {}} />
        </div>
      </Styled.Actions>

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
        <Popup
          title={<em>Exit?</em>}
          actionPrimary={() => navigate('/main')}
          actionSecondary={() => setExitConfirm(false)}
        >
          <p>
            Do you want to return to the <strong>Home Screen?</strong>
          </p>
        </Popup>
      )}
    </Styled.Container>
  );
};

export default Layout;
