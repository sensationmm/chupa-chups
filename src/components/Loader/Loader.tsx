import PuffLoader from 'react-spinners/PuffLoader';

import palette from 'src/colors';

import * as Styled from './Loader.styles';

const Loader = () => (
  <Styled.Container>
    <PuffLoader size='200px' color={palette.secondary.main} />
  </Styled.Container>
);

export default Loader;
