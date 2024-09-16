import { FC } from 'react';
import * as Styled from './Popup.styles';
import Button, { IButton } from '../Button/Button';
import { ReactComponent as Logo } from '../../assets/images/chupa-chups-logo.svg';

type IPopup = {
  title: string | JSX.Element;
  children: any;
  labelPrimary?: string;
  actionPrimary: IButton['onClick'];
  labelSecondary?: string;
  actionSecondary?: IButton['onClick'];
};

const Popup: FC<IPopup> = ({
  title,
  labelPrimary = 'Yes',
  actionPrimary,
  labelSecondary = 'No',
  actionSecondary,
  children,
}) => {
  return (
    <Styled.Container>
      <Styled.Popup>
        <Styled.Header>{title}</Styled.Header>
        <Styled.Content>{children}</Styled.Content>
        <Styled.Actions>
          <Button label={labelPrimary} onClick={actionPrimary} />
          {actionSecondary && <Button type='secondary' label={labelSecondary} onClick={actionSecondary} />}
        </Styled.Actions>
        <Styled.Logo>
          <Logo />
        </Styled.Logo>
      </Styled.Popup>
    </Styled.Container>
  );
};

export default Popup;
