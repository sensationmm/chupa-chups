import styled from 'styled-components';

import palette from 'src/colors';

export const Container = styled.div`
  background: ${palette.grey.dark};
  padding: 10px;
  border-radius: 10px;
  font-size: 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
`;

export const InnerContainer = styled.div`
  background: white;
  padding: 10px 10px 0 10px;
  border-radius: 5px;
  margin-top: 10px;
`;