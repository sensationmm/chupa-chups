import { FC } from 'react';
import * as Styled from './Popup.styles';
import Button, { IButton } from '../Button/Button';
import { ReactComponent as Logo } from '../../assets/images/chupa-chups-logo.svg';

export type IPopup = {
  title: string | JSX.Element;
  children: any;
  labelPrimary?: string;
  actionPrimary: IButton['onClick'];
  labelSecondary?: string;
  actionSecondary?: IButton['onClick'];
  showLogo?: boolean;
  type?: 'primary' | 'secondary';
};

const Popup: FC<IPopup> = ({
  title,
  labelPrimary = 'Yes',
  actionPrimary,
  labelSecondary = 'No',
  actionSecondary,
  children,
  showLogo = true,
  type = 'primary',
}) => {
  return (
    <Styled.Container>
      <Styled.Popup type={type}>
        <Styled.Header>{title}</Styled.Header>

        <Styled.Content>{children}</Styled.Content>

        <Styled.Actions>
          <Button type='secondary' label={labelPrimary} onClick={actionPrimary} />
          {actionSecondary && <Button type='tertiary' label={labelSecondary} onClick={actionSecondary} />}
        </Styled.Actions>

        {showLogo && (
          <Styled.Logo>
            <Logo />
          </Styled.Logo>
        )}
      </Styled.Popup>
    </Styled.Container>
  );
};

export default Popup;
