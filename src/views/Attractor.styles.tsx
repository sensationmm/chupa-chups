import styled from 'styled-components';

const ctaHeight = '200px';

export const Container = styled.div`
  height: 100%;
`;

export const Video = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: calc(100% - ${ctaHeight});
`;

export const Cta = styled.div`
  height: ${ctaHeight};
`;
