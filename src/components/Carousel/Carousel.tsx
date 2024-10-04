import { FC, useRef, useState } from 'react';

import * as Styled from './Carousel.styles';

type StickersCarousalProps = {
  badges: Array<string>;
  isDragAndDrop: boolean;
  setIsDragAndDrop: (isDragAndDrop: boolean) => void;
  handleDragEnd: (x: number, y: number, width: number, height: number) => void;
  dragImgRef: React.RefObject<HTMLImageElement>;
};

const Carousel: FC<StickersCarousalProps> = ({
  badges,
  isDragAndDrop,
  setIsDragAndDrop,
  handleDragEnd: onDragEnd,
  dragImgRef,
}): JSX.Element => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const prevTimeout = useRef<number | NodeJS.Timeout>(0);
  const nextTimeout = useRef<number | NodeJS.Timeout>(0);

  const [selectedSticker, setSelectedSticker] = useState<string>(null!);

  const handleDragStart = (e: React.MouseEvent<HTMLImageElement, MouseEvent>) => {
    e.preventDefault();
    if (!dragImgRef?.current) return;

    const target = e.target as HTMLImageElement;

    dragImgRef.current.src = target.src;
    const { pageX, pageY } = e;
    const width = target.width;
    const height = target.height;
    const x = pageX - width / 2;
    const y = pageY - height / 2;

    dragImgRef.current.style.left = x + 'px';
    dragImgRef.current.style.top = y + 'px';
    dragImgRef.current.width = width;
    dragImgRef.current.height = height;
    setIsDragAndDrop(true);

    document.addEventListener('mousemove', handleDrag);
    document.addEventListener('mouseup', handleDragEnd);
  };

  const handleDrag = (e: MouseEvent): void => {
    if (isDragAndDrop || !dragImgRef.current) return;
    const { pageX, pageY } = e;

    const width = dragImgRef.current.width;
    const height = dragImgRef.current.height;
    const x = pageX - width / 2;
    const y = pageY - height / 2;

    dragImgRef.current.style.left = x + 'px';
    dragImgRef.current.style.top = y + 'px';
  };

  const handleDragEnd = (e: MouseEvent): void => {
    const { pageX, pageY } = e;
    if (!dragImgRef?.current) return;

    const width = dragImgRef.current.width;
    const height = dragImgRef.current.height;
    const x = pageX - width / 2;
    const y = pageY - height / 2;
    onDragEnd(x, y, width, height);
    document.removeEventListener('mousemove', handleDrag);
    document.removeEventListener('mouseup', handleDragEnd);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLImageElement>): void => {
    if (!e?.touches || !e.touches[0]) return;
    if (!dragImgRef?.current) return;

    const target = e.target as HTMLImageElement;

    dragImgRef.current.src = target.src;
    const { pageX, pageY } = e.touches[0];
    const width = target.width;
    const height = target.height;
    const x = pageX - width / 2;
    const y = pageY - height / 2;

    dragImgRef.current.style.left = x + 'px';
    dragImgRef.current.style.top = y + 'px';
    dragImgRef.current.width = width;
    dragImgRef.current.height = height;
    setIsDragAndDrop(true);

    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);
  };

  const handleTouchMove = (e: TouchEvent): void => {
    if (!dragImgRef?.current) return;
    if (!e?.touches || !e.touches[0]) return;

    const { pageX, pageY } = e.touches[0];
    const width = dragImgRef.current.width;
    const height = dragImgRef.current.height;
    const x = pageX - width / 2;
    const y = pageY - height / 2;

    dragImgRef.current.style.left = x + 'px';
    dragImgRef.current.style.top = y + 'px';
  };

  const handleTouchEnd = (e: TouchEvent): void => {
    e.preventDefault();
    if (!dragImgRef?.current) return;
    if (!e?.changedTouches || !e.changedTouches[0]) return;

    const { pageX, pageY } = e.changedTouches[0];

    const width = dragImgRef.current.width;
    const height = dragImgRef.current.height;
    const x = pageX - width / 2;
    const y = pageY - height / 2;

    onDragEnd(x, y, width, height);

    dragImgRef.current.style.left = '0px';
    dragImgRef.current.style.top = '0px';

    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleTouchEnd);
  };

  const onClickedSticker = (image: string): void => {
    setSelectedSticker(image);
  };

  const onPreviousClicked = (): void => {
    if (sliderRef?.current && sliderRef.current?.scrollLeft > 0) {
      sliderRef.current?.scroll(sliderRef.current?.scrollLeft - 100, 0);
      prevTimeout.current = setTimeout(() => onPreviousClicked(), 10);
    }
  };

  const onNextClicked = (): void => {
    if (sliderRef?.current) {
      const maxScrollLeft = sliderRef.current.scrollWidth - sliderRef.current.clientWidth;
      if (maxScrollLeft > sliderRef.current?.scrollLeft + 100) {
        sliderRef.current?.scroll(sliderRef.current?.scrollLeft + 10, 0);
        nextTimeout.current = setTimeout(() => onNextClicked(), 10);
      } else {
        sliderRef.current?.scroll(maxScrollLeft, 0);
      }
    }
  };

  return (
    <>
      <Styled.Controls>
        <Styled.Prev
          onMouseDown={onPreviousClicked}
          onMouseUp={() => clearTimeout(prevTimeout.current)}
          onTouchStart={onPreviousClicked}
          onTouchEnd={() => clearTimeout(prevTimeout.current)}
          id='previous-button'
        >
          &lt;
        </Styled.Prev>
        <Styled.Viewport ref={sliderRef}>
          <Styled.ViewportRoll style={{ gridTemplateColumns: `repeat(${badges.length}, 1fr)` }} draggable>
            {badges.map((badge, i) => (
              <Styled.BadgeImage
                draggable
                onMouseDown={handleDragStart}
                onTouchStart={(e) => {
                  setSelectedSticker(badge);
                  handleTouchStart(e);
                }}
                onTouchEnd={() => setSelectedSticker(null!)}
                id={`sticker-${i + 1}`}
                className={`stickers-image-select ${selectedSticker === badge ? 'selected-badge' : ''}`}
                key={badge}
                src={badge}
                onClick={() => onClickedSticker(badge)}
                alt=''
                style={{ width: '200px' }}
              />
            ))}
          </Styled.ViewportRoll>
        </Styled.Viewport>
        <Styled.Next
          onMouseDown={onNextClicked}
          onMouseUp={() => clearTimeout(nextTimeout.current)}
          onTouchStart={onNextClicked}
          onTouchEnd={() => clearTimeout(nextTimeout.current)}
          id='next-button'
          className='arrow-button'
        >
          &gt;
        </Styled.Next>
      </Styled.Controls>
      <Styled.DragImage ref={dragImgRef} className={`drag-image ${isDragAndDrop ? 'show' : 'hide'}`} alt='' />
    </>
  );
};

export default Carousel;
