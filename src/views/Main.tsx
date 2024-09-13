import * as Styled from './Attractor.styles';
import { ReactComponent as ChupaHead } from '../assets/images/chupa-head.svg';

const Main = () => {
  return (
    <Styled.Container>
      <Styled.Video>
        <ChupaHead />
      </Styled.Video>
    </Styled.Container>
  );
};

export default Main;
