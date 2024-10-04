import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
`;

export const Controls = styled.div``;

export const Prev = styled.div`
  position: absolute;
  left: -50px;
  top: 50%;
  transform: translateX(-50%) translateY(-50%);
`;

export const Next = styled.div`
  position: absolute;
  right: -50px;
  top: 50%;
  transform: translateX(50%) translateY(-50%);
`;

export const Viewport = styled.div`
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  margin-top: 50px;
`;

export const ViewportRoll = styled.div`
  display: grid;
  grid-column-gap: 30px;
`;

export const BadgeImage = styled.img`
  &.selected-badge {
    -webkit-filter: brightness(50%);
    filter: brightness(50%);
  }
`;

export const DragImage = styled.img`
  position: fixed;

  &.show {
    display: block;
  }

  &.hide {
    display: none;
  }
`;
