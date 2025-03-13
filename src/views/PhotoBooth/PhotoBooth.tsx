import { useEffect, useMemo, useRef, useState } from 'react';
import { FaceLandmarker, FilesetResolver } from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3';
import ReactGA from 'react-ga4';
import { useNavigate } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import palette from 'src/colors';

import { canvasConstraints, webcamConstraints } from 'src/config/camera';
import { useFaceDetectionContext } from 'src/context/FaceDetectionContext';
import { useOnlineContext } from 'src/context/OnlineContext';

import Button from 'src/components/Button/Button';
import Layout from 'src/components/Layout/Layout';
import QRCode from 'src/components/QRCode/QRCode';

import Dinosaur from 'src/assets/images/avatar-dinosaur.png';
import Elephant from 'src/assets/images/avatar-elephant.png';
import Tiger from 'src/assets/images/avatar-tiger.png';
import Background1 from 'src/assets/images/BG1.jpg';
import Background2 from 'src/assets/images/BG2.jpg';
import Background3 from 'src/assets/images/BG3.jpg';
import { ReactComponent as Icon } from 'src/assets/images/chupa-chups-icon.svg';
import EarLeftDinosaur from 'src/assets/images/filters/ear-left-dinosaur.png';
import EarLeftElephant from 'src/assets/images/filters/ear-left-elephant.png';
import EarRightDinosaur from 'src/assets/images/filters/ear-right-dinosaur.png';
import EarRightElephant from 'src/assets/images/filters/ear-right-elephant.png';
import HeadDinosaur from 'src/assets/images/filters/head-dinosaur.png';
import HeadElephant from 'src/assets/images/filters/head-elephant.png';
import HeadTiger from 'src/assets/images/filters/head-tiger.png';
import JawDinosaur from 'src/assets/images/filters/jaw-dinosaur.png';
import JawTiger from 'src/assets/images/filters/jaw-tiger.png';
import SnoutDinosaur from 'src/assets/images/filters/snout-dinosaur.png';
import SnoutElephant from 'src/assets/images/filters/snout-elephant.png';
import SnoutTiger from 'src/assets/images/filters/snout-tiger.png';
import { ReactComponent as IconPhotoBooth } from 'src/assets/images/icon-photobooth.svg';
import PhotoBoothCover from 'src/assets/images/photo-booth.png';

import Badges from './Badges';
import * as Styled from './PhotoBooth.styles';
import { StepsEnum } from './steps';

import { Results, SelfieSegmentation } from '@mediapipe/selfie_segmentation';
import { del, put } from '@vercel/blob';

const pages = ['Start', 'Background', 'Filter', 'Capture', 'Badges', 'Download'];

const PhotoBooth = () => {
  const navigate = useNavigate();
  const { isOnline } = useOnlineContext();

  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const imgRef = useRef<HTMLImageElement>(null!);

  const [stepNum, setStepNum] = useState<StepsEnum>(StepsEnum.START);
  const [url, setUrl] = useState<string>('');
  const [cameraReady, setCameraReady] = useState<boolean>(true);
  const [takePictureCountdown, setTakePictureCountdown] = useState<number>(3);
  const [selectedBackground, setSelectedBackground] = useState<number>(0);
  const [selectedFilter, setSelectedFilter] = useState<number>(0);
  const [faceLandmarker, setFaceLandmarker] = useState<any>(null!);

  const [pictureData, setPictureData] = useState<string>('');
  const [finalSelfieData, setFinalSelfieData] = useState<HTMLCanvasElement>();
  const [pictureCaptured, setPictureCaptured] = useState<boolean>(false);
  const [pictureReady, setPictureReady] = useState<boolean>(false);
  const [saveFailed, setSaveFailed] = useState<boolean>(false);

  const { webcamRef } = useFaceDetectionContext();

  let ctx: CanvasRenderingContext2D = null!;
  let selfieSegmentation: SelfieSegmentation;
  let sendSegmentationInterval: NodeJS.Timer;
  let takePictureInterval: NodeJS.Timer;
  let retryTimeout: NodeJS.Timer;
  let faceLandmarks: any;

  const facemapPoints = useMemo(
    () => ({
      earLeft: 297,
      earRight: 67,
      head: 10,
      jaw: 16,
      snout: 6,
    }),
    []
  );

  const deleteSelfie = async (selfieUrl: string) => {
    if (selfieUrl !== '' && isOnline) {
      await del(selfieUrl, { token: process.env.REACT_APP_BLOB_READ_WRITE_TOKEN });
    }
  };

  useEffect(() => {
    !faceLandmarker && createFaceLandmarker();
  }, []);

  useEffect(() => {
    return () => {
      deleteSelfie(url);
    };
  }, [url]);

  useEffect(() => {
    if (webcamRef?.current && stepNum > 0 && stepNum < 4 && faceLandmarker) {
      init(faceLandmarker);
    }

    return () => {
      clearInterval(sendSegmentationInterval);
      clearInterval(takePictureInterval);
      clearTimeout(retryTimeout);
    };
  }, [stepNum, faceLandmarker, selectedFilter]);

  useEffect(() => {
    if (takePictureCountdown === 0) {
      clearInterval(sendSegmentationInterval);
      clearInterval(takePictureInterval);
      setCameraReady(false);
      setPictureCaptured(true);

      if (stepNum !== StepsEnum.SELECT_BADGES && stepNum !== StepsEnum.DOWNLOAD) {
        setPictureData(canvasRef?.current.toDataURL());
        setStepNum(StepsEnum.SELECT_BADGES);
      }
    }
  }, [takePictureCountdown]);

  useEffect(() => {
    stepNum === StepsEnum.PHOTO_CAPTURE && takePicture();
    stepNum !== 0 && ReactGA.send({ hitType: 'pageview', page_title: `Photo Booth ${pages[stepNum]}` });
  }, [stepNum]);

  useEffect(() => {
    isOnline && stepNum === 5 && savePhoto();
  }, [isOnline]);

  const titles = [
    '',
    <h1 key='title-1'>
      Choose a <em>scene</em>
    </h1>,
    <h1 key='title-2'>
      Pick a <em>face</em>
    </h1>,
    <h1 key='title-3'>
      Strike a <em>pose</em>
    </h1>,
    <h1 key='title-4'>
      Add <em>badges</em>
    </h1>,
    '',
  ];
  const labels = ['Start', 'Continue', 'Capture', '', 'Finish', 'Restart'];
  const backgrounds = [Background1, Background2, Background3];
  const filters = [Elephant, Dinosaur, Tiger];
  const faces = [
    {
      earLeft: 'EarLeftElephant',
      earRight: 'EarRightElephant',
      head: 'HeadElephant',
      jaw: '',
      snout: 'SnoutElephant',
    },
    {
      earLeft: 'EarLeftDinosaur',
      earRight: 'EarRightDinosaur',
      head: 'HeadDinosaur',
      jaw: 'JawDinosaur',
      snout: 'SnoutDinosaur',
    },
    { earLeft: '', earRight: '', head: 'HeadTiger', jaw: 'JawTiger', snout: 'SnoutTiger' },
  ];

  const createFaceLandmarker = async () => {
    const filesetResolver = await FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm'
    );
    const result = await FaceLandmarker.createFromOptions(filesetResolver, {
      baseOptions: {
        delegate: 'CPU',
        modelAssetPath: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`,
      },
      numFaces: 3,
      outputFaceBlendshapes: true,
      runningMode: 'VIDEO',
    });

    setFaceLandmarker(result);
  };

  const init = (facelandmarker: any): void => {
    try {
      selfieSegmentation?.close();
      selfieSegmentation = new SelfieSegmentation({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`,
      });

      if (canvasRef?.current) {
        ctx = canvasRef.current.getContext('2d') as CanvasRenderingContext2D;
      }

      const constraints = {
        video: {
          height: { max: webcamConstraints.height },
          width: { max: webcamConstraints.width },
        },
      };

      navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
        if (webcamRef?.current) {
          webcamRef.current.srcObject = stream;
        }
      });

      selfieSegmentation.setOptions({
        modelSelection: 1,
        selfieMode: true,
      });

      selfieSegmentation.onResults(onResults);
      const sendToSegmentation = async () => {
        if (webcamRef.current && webcamRef.current.video.readyState === 4) {
          const video = webcamRef.current.video;
          await selfieSegmentation.send({ image: video });

          if ([StepsEnum.SELECT_FILTER, StepsEnum.PHOTO_CAPTURE].includes(stepNum)) {
            faceLandmarks = await facelandmarker?.detectForVideo(video, performance.now());
            drawFacialFilters(faceLandmarks);
          }
        }
      };

      sendSegmentationInterval = setInterval(sendToSegmentation, 100);
    } catch (error) {
      console.log('memory error', error);
    }
  };

  const onResults = (results: Results): void => {
    setCameraReady(true);
    if (!ctx) return;
    ctx.save();
    ctx.clearRect(0, 0, webcamConstraints.width, webcamConstraints.height);
    ctx.drawImage(results.segmentationMask, 0, 0, webcamConstraints.width, webcamConstraints.height);

    // Only overwrite existing pixels.
    ctx.globalCompositeOperation = 'source-out';
    ctx.drawImage(imgRef.current, 0, 0, webcamConstraints.width, webcamConstraints.height);
    ctx.drawImage(results.image, 0, 0, webcamConstraints.width, webcamConstraints.height);
    ctx.restore();
  };

  const drawEarLeft = (landmark: any, zoom: number, personCount: number) => {
    const imgDim = {
      height: 100,
      width: 154,
    };

    if (faces[selectedFilter].earLeft !== '') {
      const snout = document.getElementById(`${faces[selectedFilter].earLeft}${personCount}`) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - (landmark?.x * webcamConstraints.width + 30 * zoom);
      const posY = landmark?.y * webcamConstraints.height;
      ctx.drawImage(snout, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawEarRight = (landmark: any, zoom: number, personCount: number) => {
    const imgDim = {
      height: 100,
      width: 154,
    };

    if (faces[selectedFilter].earRight !== '') {
      const snout = document.getElementById(`${faces[selectedFilter].earRight}${personCount}`) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width + 30 * zoom;
      const posY = landmark?.y * webcamConstraints.height;
      ctx.drawImage(snout, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawSnout = (landmark: any, zoom: number, personCount: number) => {
    const imgDim = {
      height: 351,
      width: 230,
    };

    if (faces[selectedFilter].snout !== '') {
      const snout = document.getElementById(`${faces[selectedFilter].snout}${personCount}`) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width;
      const posY = landmark?.y * webcamConstraints.height;
      ctx.drawImage(snout, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawJaw = (landmark: any, zoom: number, personCount: number) => {
    const imgDim = {
      height: 229,
      width: 172,
    };

    if (faces[selectedFilter].jaw !== '') {
      const jaw = document.getElementById(`${faces[selectedFilter].jaw}${personCount}`) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width;
      const posY = (landmark?.y - 0.07) * webcamConstraints.height;
      ctx.drawImage(jaw, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawHead = (landmark: any, zoom: number, personCount: number) => {
    const imgDim = {
      height: 500,
      width: 534,
    };
    if (faces[selectedFilter].head !== '') {
      const jaw = document.getElementById(`${faces[selectedFilter].head}${personCount}`) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width;
      const posY = landmark?.y * webcamConstraints.height - 200 * zoom;
      ctx.drawImage(jaw, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawFacialFilters = (landmarks: any) => {
    if (!ctx || !landmarks) return;

    landmarks.faceLandmarks.forEach((detectedFace: any, count: number) => {
      const zoom = detectedFace[195].z * -30;
      const personCount = count + 1;
      drawHead(detectedFace[facemapPoints.head], zoom, personCount);
      drawJaw(detectedFace[facemapPoints.jaw], zoom, personCount);
      drawSnout(detectedFace[facemapPoints.snout], zoom, personCount);
      drawEarLeft(detectedFace[facemapPoints.earLeft], zoom, personCount);
      drawEarRight(detectedFace[facemapPoints.earRight], zoom, personCount);
    });
  };

  const takePicture = () => {
    takePictureInterval = setInterval(
      () => setTakePictureCountdown((oldNumber) => (oldNumber - 1 > 0 ? oldNumber - 1 : 0)),
      1000
    );
  };

  const savePhoto = async () => {
    setSaveFailed(false);

    try {
      const canvasBlob = await new Promise((resolve) => {
        finalSelfieData?.toBlob(resolve, 'image/jpeg');
      });

      if (!isOnline) {
        setSaveFailed(true);
      }

      const blob = await put('selfie.png', canvasBlob as Blob, {
        access: 'public',
        token: process.env.REACT_APP_BLOB_READ_WRITE_TOKEN,
      });

      setUrl(blob.url);

      setPictureReady(true);

      ReactGA.event({
        action: 'Selfie Captured',
        category: 'Photo Booth',
      });
      return blob;
    } catch (e) {
      console.error(e);
      setSaveFailed(true);
    }
  };

  const onPrevStep = () => {
    if (stepNum > 0 && stepNum !== StepsEnum.SELECT_BADGES) {
      setStepNum(stepNum - 1);
    } else if (stepNum === StepsEnum.SELECT_BADGES) {
      setStepNum(StepsEnum.SELECT_FILTER);
      setTakePictureCountdown(3);
    } else {
      navigate('/main');
    }
  };

  const onNextStep = async () => {
    if (stepNum < 4) {
      setStepNum(stepNum + 1);
    } else if (stepNum === 4) {
      setStepNum(stepNum + 1);
      isOnline && savePhoto();
    } else {
      deleteSelfie(url);
      setUrl('');
      ReactGA.event({
        action: 'Photo Booth Restart',
        category: 'Photo Booth',
      });
      setStepNum(0);
      setTakePictureCountdown(3);
    }
  };

  const retrySave = () => {
    setPictureReady(false);
    setSaveFailed(false);
    retryTimeout = setTimeout(() => savePhoto(), 2000);
  };

  return (
    <Layout
      Icon={IconPhotoBooth}
      labelPrimary={labels[stepNum]}
      actionPrimary={onNextStep}
      actionSecondary={onPrevStep}
      hideHeader={
        stepNum === StepsEnum.PHOTO_CAPTURE ||
        (stepNum === StepsEnum.DOWNLOAD && !pictureReady && isOnline) ||
        (stepNum === StepsEnum.DOWNLOAD && saveFailed)
      }
    >
      {stepNum === StepsEnum.START ? (
        <Styled.Intro>
          <img src={PhotoBoothCover} alt='PhotoBooth' />
        </Styled.Intro>
      ) : (
        <Styled.Container>
          {titles[stepNum]}

          <Styled.Camera style={{ top: stepNum === StepsEnum.DOWNLOAD ? '170px' : undefined }}>
            {!cameraReady && !pictureCaptured && (
              <Styled.CameraLoader>
                <PuffLoader size={200} color={palette.secondary.main} />
              </Styled.CameraLoader>
            )}

            <div
              style={{
                height: canvasConstraints.height,
                overflow: 'hidden',
                position: 'absolute',
                top: 0,
                width: canvasConstraints.width,
                zIndex: 2,
              }}
            >
              {stepNum <= StepsEnum.PHOTO_CAPTURE && (
                <>
                  <canvas
                    style={{ position: 'relative', top: 0, zIndex: 8 }}
                    ref={canvasRef}
                    width={webcamConstraints.width}
                    height={webcamConstraints.width}
                  />
                  <img
                    style={{
                      display: cameraReady || pictureCaptured ? 'block' : 'none',
                      left: `-${(webcamConstraints.width - canvasConstraints.width) / 2}px`,
                      position: 'absolute',
                      top: 0,
                    }}
                    ref={imgRef}
                    src={backgrounds[selectedBackground]}
                    width={webcamConstraints.width}
                    height={webcamConstraints.height}
                    alt=''
                  />
                </>
              )}
            </div>

            {stepNum === StepsEnum.SELECT_BADGES && (
              <Badges
                pictureData={pictureData}
                saveCanvas={setFinalSelfieData}
                selectedBackground={backgrounds[selectedBackground]}
              />
            )}

            {stepNum === StepsEnum.DOWNLOAD && (
              <img
                src={finalSelfieData?.toDataURL()}
                style={{ left: '-50px', position: 'absolute', top: '-50px' }}
                alt='Having Fun in BCN'
              />
            )}

            {(cameraReady || pictureCaptured) && stepNum !== StepsEnum.DOWNLOAD && (
              <>
                <Styled.ChupaIcon>
                  <Icon />
                </Styled.ChupaIcon>
                <Styled.Tagline>
                  <em>fun</em> in <em>Barcelona</em>
                </Styled.Tagline>
              </>
            )}
          </Styled.Camera>

          <Styled.Options style={{ top: `${(canvasConstraints.width || 0) + 70}px` }}>
            {stepNum === StepsEnum.SELECT_SCENE &&
              backgrounds?.map((bg, count) => (
                <Styled.Option
                  key={`background-option-${count}`}
                  selected={selectedBackground === count}
                  onClick={() => setSelectedBackground(count)}
                >
                  <img src={bg} alt={`Background ${count + 1}`} />
                </Styled.Option>
              ))}

            {stepNum === StepsEnum.SELECT_FILTER &&
              filters?.map((bg, count) => (
                <Styled.OptionFilter
                  key={`filter-option-${count}`}
                  selected={selectedFilter === count}
                  onClick={() => setSelectedFilter(count)}
                >
                  <img src={bg} alt={`Filter ${count + 1}`} />
                </Styled.OptionFilter>
              ))}
          </Styled.Options>

          {stepNum === StepsEnum.PHOTO_CAPTURE && (
            <Styled.Countdown style={{ top: `${(canvasConstraints.width || 0) + 70}px` }}>
              <Styled.CountdownItem selected={takePictureCountdown === 3}>3</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 2}>2</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 1}>1</Styled.CountdownItem>
            </Styled.Countdown>
          )}

          {stepNum === StepsEnum.SELECT_BADGES && <Styled.CameraFlash />}

          {!isOnline && stepNum === StepsEnum.DOWNLOAD && (
            <Styled.ShowQRCode style={{ top: `${(canvasConstraints.width || 0) + 220}px` }}>
              <h2 style={{ textAlign: 'center' }}>
                Experience Offline
                <br />
                Cannot download selfie
              </h2>
            </Styled.ShowQRCode>
          )}

          {isOnline && saveFailed && stepNum === StepsEnum.DOWNLOAD && (
            <div style={{ top: `${(canvasConstraints.width || 0) + 220}px` }}>
              <h2 style={{ textAlign: 'center' }}>Save Failed</h2>
              <Button onClick={retrySave} label='Retry' />
            </div>
          )}

          {!saveFailed && isOnline && stepNum === StepsEnum.DOWNLOAD && !pictureReady && (
            <Styled.LoadingQRCode style={{ top: `${(canvasConstraints.width || 0) + 240}px` }}>
              <PuffLoader size={200} color={palette.secondary.main} />
            </Styled.LoadingQRCode>
          )}

          {!saveFailed && isOnline && stepNum === StepsEnum.DOWNLOAD && pictureReady && (
            <Styled.ShowQRCodeContainer style={{ top: `${(canvasConstraints.width || 0) + 180}px` }}>
              <Styled.ShowQRCode>
                <QRCode url={url} />
                <h2>
                  To download your <em>selfie</em>
                </h2>
              </Styled.ShowQRCode>
              <p>
                Your selfie is not stored and will be deleted at the end of your session. <br />
                For more information tap the (i)
              </p>
            </Styled.ShowQRCodeContainer>
          )}
        </Styled.Container>
      )}

      <Styled.FilterImage src={SnoutElephant} id='SnoutElephant1' />
      <Styled.FilterImage src={HeadElephant} id='HeadElephant1' />
      <Styled.FilterImage src={EarLeftElephant} id='EarLeftElephant1' />
      <Styled.FilterImage src={EarRightElephant} id='EarRightElephant1' />
      <Styled.FilterImage src={SnoutDinosaur} id='SnoutDinosaur1' />
      <Styled.FilterImage src={JawDinosaur} id='JawDinosaur1' />
      <Styled.FilterImage src={EarLeftDinosaur} id='EarLeftDinosaur1' />
      <Styled.FilterImage src={EarRightDinosaur} id='EarRightDinosaur1' />
      <Styled.FilterImage src={HeadDinosaur} id='HeadDinosaur1' />
      <Styled.FilterImage src={JawTiger} id='JawTiger1' />
      <Styled.FilterImage src={SnoutTiger} id='SnoutTiger1' />
      <Styled.FilterImage src={HeadTiger} id='HeadTiger1' />

      <Styled.FilterImage src={SnoutElephant} id='SnoutElephant2' />
      <Styled.FilterImage src={HeadElephant} id='HeadElephant2' />
      <Styled.FilterImage src={EarLeftElephant} id='EarLeftElephant2' />
      <Styled.FilterImage src={EarRightElephant} id='EarRightElephant2' />
      <Styled.FilterImage src={SnoutDinosaur} id='SnoutDinosaur2' />
      <Styled.FilterImage src={JawDinosaur} id='JawDinosaur2' />
      <Styled.FilterImage src={EarLeftDinosaur} id='EarLeftDinosaur2' />
      <Styled.FilterImage src={EarRightDinosaur} id='EarRightDinosaur2' />
      <Styled.FilterImage src={HeadDinosaur} id='HeadDinosaur2' />
      <Styled.FilterImage src={JawTiger} id='JawTiger2' />
      <Styled.FilterImage src={SnoutTiger} id='SnoutTiger2' />
      <Styled.FilterImage src={HeadTiger} id='HeadTiger2' />

      <Styled.FilterImage src={SnoutElephant} id='SnoutElephant3' />
      <Styled.FilterImage src={HeadElephant} id='HeadElephant3' />
      <Styled.FilterImage src={EarLeftElephant} id='EarLeftElephant3' />
      <Styled.FilterImage src={EarRightElephant} id='EarRightElephant3' />
      <Styled.FilterImage src={SnoutDinosaur} id='SnoutDinosaur3' />
      <Styled.FilterImage src={JawDinosaur} id='JawDinosaur3' />
      <Styled.FilterImage src={EarLeftDinosaur} id='EarLeftDinosaur3' />
      <Styled.FilterImage src={EarRightDinosaur} id='EarRightDinosaur3' />
      <Styled.FilterImage src={HeadDinosaur} id='HeadDinosaur3' />
      <Styled.FilterImage src={JawTiger} id='JawTiger3' />
      <Styled.FilterImage src={SnoutTiger} id='SnoutTiger3' />
      <Styled.FilterImage src={HeadTiger} id='HeadTiger3' />
    </Layout>
  );
};

export default PhotoBooth;
