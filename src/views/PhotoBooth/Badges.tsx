import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { Image as KonvaImage, Layer as KonvaLayer, Stage as KonvaStage } from 'react-konva';

import palette from 'src/colors';

import { canvasConstraints, webcamConstraints, webcamToCanvasConversion } from 'src/config/camera';
import config from 'src/config/photo-booth.json';
import { genUuid } from 'src/utils/genUuid';

import Carousel from 'src/components/Carousel/Carousel';

import BadgeHola from 'src/assets/images/badges/HOLA.png';
import BadgeLogo from 'src/assets/images/badges/LOGO.png';
import BadgeLollipop from 'src/assets/images/badges/LOLLIPOP.png';
import BadgeOK from 'src/assets/images/badges/OK.png';
import BadgeSparkles from 'src/assets/images/badges/SPARKLES.png';
import BadgeSpeechBubble from 'src/assets/images/badges/SPEECH-BUBBLE.png';
import BadgeThumbsUp from 'src/assets/images/badges/THUMBS-UP.png';
import BadgeWatermelon from 'src/assets/images/badges/WATERMELON.png';

import * as Styled from './PhotoBooth.styles';

type IBadges = {
  pictureData: string;
  saveCanvas: (data: HTMLCanvasElement) => void;
  selectedBackground: string;
};

const Badges: FC<IBadges> = ({ pictureData, saveCanvas, selectedBackground }): JSX.Element => {
  const currentImageElem = useMemo<HTMLImageElement>(() => {
    const imageElem = new Image();
    imageElem.src = pictureData;
    imageElem.width = webcamConstraints.width;
    imageElem.height = webcamConstraints.height * webcamToCanvasConversion;
    return imageElem;
  }, [selectedBackground]);

  const currentBackgroundElem = useMemo<HTMLImageElement>(() => {
    const imageElem = new Image();
    imageElem.src = selectedBackground;
    imageElem.width = webcamConstraints.width;
    imageElem.height = webcamConstraints.height;
    return imageElem;
  }, [pictureData]);

  const stageRef = useRef<any>(null!);
  const dragImgRef = useRef<HTMLImageElement>(null!);

  const [stickersLayer, setStickersLayer] = useState<JSX.Element[]>([]);
  const [isDragAndDrop, setIsDragAndDrop] = useState<boolean>(false);

  useEffect(() => {
    onComplete();
  }, []);

  const onCanvasClicked = (x: number, y: number): void => {
    const clonedElem = dragImgRef.current.cloneNode(true) as HTMLImageElement;
    setStickersLayer([
      ...stickersLayer,
      <KonvaImage key={genUuid()} image={clonedElem} draggable x={x - 150 / 2} y={y - 150 / 2} />,
    ]);
    setIsDragAndDrop(false);
    onComplete();
  };
  const oversizeImageOffset = (webcamConstraints.width - canvasConstraints.width) / 2;

  const onComplete = async () => {
    const frameCanvas = document.createElement('canvas');
    frameCanvas.width = config.canvasSize.width;
    frameCanvas.height = config.canvasSize.height;

    const frameCtx = frameCanvas.getContext('2d') as CanvasRenderingContext2D;

    const currentImageCanvas = document.createElement('canvas');
    currentImageCanvas.width = canvasConstraints.width;
    currentImageCanvas.height = canvasConstraints.height;

    const currentImageCtx = currentImageCanvas.getContext('2d') as CanvasRenderingContext2D;

    const getIcon = async (): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const image = new Image();
        image.src = '/chupa-chups-icon.png';
        image.width = 160;
        image.height = 160;
        image.onload = (): void => resolve(image);
        image.onerror = (): void => resolve(image);
      });
    };
    const ChupaChupsIcon = await getIcon();

    const getTagline = async (): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const image = new Image();
        image.src = '/tagline.png';
        image.width = 160;
        image.height = 160;
        image.onload = (): void => resolve(image);
        image.onerror = (): void => resolve(image);
      });
    };
    const Tagline = await getTagline();

    const getFrameLeft = async (): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const image = new Image();
        image.src = '/frame-left.jpg';
        image.width = 160;
        image.height = 160;
        image.onload = (): void => resolve(image);
        image.onerror = (): void => resolve(image);
      });
    };
    const FrameLeft = await getFrameLeft();

    const getFrameRight = async (): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const image = new Image();
        image.src = '/frame-right.jpg';
        image.width = 160;
        image.height = 160;
        image.onload = (): void => resolve(image);
        image.onerror = (): void => resolve(image);
      });
    };
    const FrameRight = await getFrameRight();

    frameCtx.fillStyle = palette.primary.main;
    frameCtx.fillRect(0, 0, config.canvasSize.width, config.canvasSize.height);
    frameCtx.fillStyle = palette.primary.contrast;
    frameCtx.fillRect(50, 50, config.outputSize.width + 20, config.outputSize.height + 20);
    frameCtx.fillStyle = palette.secondary.main;
    frameCtx.fillRect(40, 40, config.outputSize.width + 20, config.outputSize.height + 20);

    frameCtx.drawImage(
      currentBackgroundElem,
      oversizeImageOffset * -1 + 50,
      50,
      webcamConstraints.width,
      webcamConstraints.height
    );
    frameCtx.drawImage(
      currentImageElem,
      oversizeImageOffset * -1 + 50,
      50,
      webcamConstraints.width,
      webcamConstraints.height * webcamToCanvasConversion
    );
    const layerChildren = stageRef.current.children[2].children;

    if (layerChildren.length) {
      const promises = await layerChildren.map((child: any) => {
        return new Promise((resolve) => {
          const newStickerImage = new Image();
          const currentSticker = child.attrs.image as HTMLImageElement;
          newStickerImage.src = currentSticker.src;
          newStickerImage.onload = (): void => {
            const ratio = 1;
            const x = child._lastPos?.x || child.attrs.x;
            const y = child._lastPos?.y || child.attrs.y;
            currentImageCtx.drawImage(
              newStickerImage,
              oversizeImageOffset * -1 + x,
              y * ratio,
              currentSticker.width * ratio,
              currentSticker.height * ratio
            );
            resolve(newStickerImage);
          };
          newStickerImage.onerror = resolve;
        });
      });
      await Promise.all(promises);
    }

    frameCtx.drawImage(currentImageCanvas, 50, 50, config.outputSize.width, config.outputSize.height);

    frameCtx.drawImage(Tagline, 106, config.outputSize.height - 58);
    frameCtx.drawImage(FrameLeft, oversizeImageOffset * -1 + 50, 50);
    frameCtx.drawImage(FrameRight, config.canvasSize.width - 49, 50);
    frameCtx.drawImage(ChupaChupsIcon, config.canvasSize.width - 210, 20, 200, 200);

    saveCanvas(frameCanvas);
  };

  const handleDragEnd = (x: number, y: number, width: number, height: number): void => {
    const bound = stageRef.current.content.getBoundingClientRect();
    const posX = x - bound.x + width / 2 - window.scrollX;
    const posY = y - bound.y + height / 2 - window.scrollY;
    onCanvasClicked(posX, posY);
  };

  return (
    <>
      <Styled.KanvaContainer>
        <KonvaStage
          style={{
            left: `-${oversizeImageOffset}px`,
            top: '0px',
          }}
          width={webcamConstraints.width}
          height={webcamConstraints.height}
          ref={stageRef}
          onClick={(e: any) => onCanvasClicked(e.currentTarget.pointerPos.x, e.currentTarget.pointerPos.y)}
          onTap={(e: any) => onCanvasClicked(e.currentTarget.pointerPos.x, e.currentTarget.pointerPos.y)}
        >
          <KonvaLayer>
            <KonvaImage image={currentBackgroundElem} />
          </KonvaLayer>
          <KonvaLayer>
            <KonvaImage image={currentImageElem} />
          </KonvaLayer>
          <KonvaLayer>{stickersLayer}</KonvaLayer>
        </KonvaStage>
      </Styled.KanvaContainer>

      <div style={{ position: 'relative', top: canvasConstraints.height }}>
        <Carousel
          isDragAndDrop={isDragAndDrop}
          dragImgRef={dragImgRef}
          setIsDragAndDrop={setIsDragAndDrop}
          handleDragEnd={handleDragEnd}
          badges={[
            BadgeLogo,
            BadgeHola,
            BadgeLollipop,
            BadgeOK,
            BadgeSparkles,
            BadgeSpeechBubble,
            BadgeThumbsUp,
            BadgeWatermelon,
          ]}
        />
      </div>
    </>
  );
};

export default Badges;
