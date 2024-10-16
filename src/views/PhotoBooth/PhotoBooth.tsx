import { useEffect, useMemo, useRef, useState } from 'react';
import { FaceLandmarker, FilesetResolver } from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3';
import ReactGA from 'react-ga4';
import { useNavigate } from 'react-router-dom';
import Loader from 'react-spinners/PuffLoader';

import palette from 'src/colors';

import { webcamConstraints } from 'src/config/camera';
import config from 'src/config/photo-booth.json';
import { useFaceDetectionContext } from 'src/context/FaceDetectionContext';
import { genUuid } from 'src/utils/genUuid';
import useNetworkStatus from 'src/utils/useNetworkStatus';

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

const PhotoBooth = () => {
  const navigate = useNavigate();
  const { isOnline } = useNetworkStatus();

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
  const [finalSelfieData, setFinalSelfieData] = useState<string>('');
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

  useEffect(() => {
    !faceLandmarker && createFaceLandmarker();
  }, []);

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
      selfieSegmentation?.close();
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
    stepNum === StepsEnum.START && init(faceLandmarker);

    ReactGA.event({
      action: 'Next Step',
      category: 'Photo Booth',
      label: StepsEnum[stepNum].toString(),
    });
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
  const stepOptions = [
    {},
    { options: backgrounds, selected: selectedBackground, setSelected: setSelectedBackground },
    { options: filters, selected: selectedFilter, setSelected: setSelectedFilter },
    {},
  ];

  const createFaceLandmarker = async () => {
    const filesetResolver = await FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm'
    );
    const result = await FaceLandmarker.createFromOptions(filesetResolver, {
      baseOptions: {
        delegate: 'GPU',
        modelAssetPath: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`,
      },
      numFaces: 1,
      outputFaceBlendshapes: true,
      runningMode: 'VIDEO',
    });

    setFaceLandmarker(result);
  };

  const init = (facelandmarker: any): void => {
    try {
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
      console.log(error);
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

  const drawEarLeft = (landmark: any, zoom: number) => {
    const imgDim = {
      height: 100,
      width: 154,
    };

    if (faces[selectedFilter].earLeft !== '') {
      const snout = document.getElementById(faces[selectedFilter].earLeft) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - (landmark?.x * webcamConstraints.width + 30 * zoom);
      const posY = landmark?.y * webcamConstraints.height;
      ctx.drawImage(snout, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawEarRight = (landmark: any, zoom: number) => {
    const imgDim = {
      height: 100,
      width: 154,
    };

    if (faces[selectedFilter].earRight !== '') {
      const snout = document.getElementById(faces[selectedFilter].earRight) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width + 30 * zoom;
      const posY = landmark?.y * webcamConstraints.height;
      ctx.drawImage(snout, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawSnout = (landmark: any, zoom: number) => {
    const imgDim = {
      height: 351,
      width: 230,
    };

    if (faces[selectedFilter].snout !== '') {
      const snout = document.getElementById(faces[selectedFilter].snout) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width;
      const posY = landmark?.y * webcamConstraints.height;
      ctx.drawImage(snout, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawJaw = (landmark: any, zoom: number) => {
    const imgDim = {
      height: 229,
      width: 172,
    };

    if (faces[selectedFilter].jaw !== '') {
      const jaw = document.getElementById(faces[selectedFilter].jaw) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width;
      const posY = (landmark?.y - 0.11) * webcamConstraints.height;
      ctx.drawImage(jaw, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawHead = (landmark: any, zoom: number) => {
    const imgDim = {
      height: 500,
      width: 534,
    };
    if (faces[selectedFilter].head !== '') {
      const jaw = document.getElementById(faces[selectedFilter].head) as CanvasImageSource;

      const offsetX = webcamConstraints.width - (imgDim.width / 2) * zoom;
      const posX = offsetX - landmark?.x * webcamConstraints.width;
      const posY = landmark?.y * webcamConstraints.height - 200 * zoom;
      ctx.drawImage(jaw, posX, posY, imgDim.width * zoom, imgDim.height * zoom);
    }
  };

  const drawFacialFilters = (landmarks: any) => {
    if (!ctx || !landmarks) return;
    const zoom = landmarks.faceLandmarks?.[0]?.[6].z * -30;
    drawHead(landmarks.faceLandmarks?.[0]?.[facemapPoints.head], zoom);
    drawJaw(landmarks.faceLandmarks?.[0]?.[facemapPoints.jaw], zoom);
    drawSnout(landmarks.faceLandmarks?.[0]?.[facemapPoints.snout], zoom);
    drawEarLeft(landmarks.faceLandmarks?.[0]?.[facemapPoints.earLeft], zoom);
    drawEarRight(landmarks.faceLandmarks?.[0]?.[facemapPoints.earRight], zoom);
  };

  const takePicture = () => {
    takePictureInterval = setInterval(
      () => setTakePictureCountdown((oldNumber) => (oldNumber - 1 > 0 ? oldNumber - 1 : 0)),
      1000
    );
  };

  const savePhoto = () => {
    setSaveFailed(false);
    const uuid = genUuid();
    setUrl(config.s3BucketUrl + uuid + '.png');

    fetch(config.uploadUrl, {
      body: JSON.stringify({
        bucketName: 'chupa-chups-selfie-experience-images',
        format: 'png',
        imageBase64: finalSelfieData,
        uuid,
      }),
      cache: 'no-cache',
      headers: {
        Accept: 'application/json',
      },
      method: 'POST',
    })
      .then((response) => {
        setPictureReady(true);
        return response.json();
      })
      .then(console.log)
      .catch((e) => {
        console.error(e);
        setSaveFailed(true);
      });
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

  const onNextStep = () => {
    if (stepNum < 4) {
      setStepNum(stepNum + 1);
    } else if (stepNum === 4) {
      setStepNum(stepNum + 1);
      isOnline && savePhoto();
    } else {
      ReactGA.event({
        action: 'Next Step',
        category: 'Photo Booth',
        label: 'RESTART',
      });
      setStepNum(StepsEnum.START);
      setTakePictureCountdown(3);
      init(faceLandmarker);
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
                <Loader color={palette.secondary.main} size={200} />
              </Styled.CameraLoader>
            )}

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
                    position: 'absolute',
                    top: 0,
                    zIndex: 2,
                  }}
                  ref={imgRef}
                  src={backgrounds[selectedBackground]}
                  width={webcamConstraints.width}
                  height={webcamConstraints.width}
                  alt=''
                />
              </>
            )}

            {stepNum === StepsEnum.SELECT_BADGES && (
              <Badges
                pictureData={pictureData}
                saveCanvas={setFinalSelfieData}
                selectedBackground={backgrounds[selectedBackground]}
              />
            )}

            {stepNum === StepsEnum.DOWNLOAD && (
              <img
                src={finalSelfieData}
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
                  Having <em>fun</em> in <em>BCN</em>
                </Styled.Tagline>
              </>
            )}
          </Styled.Camera>

          <Styled.Options style={{ top: `${(webcamConstraints.width || 0) + 70}px` }}>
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
                <div
                  key={`filter-option-${count}`}
                  // selected={selectedFilter === count}
                  onClick={() => setSelectedFilter(count)}
                >
                  <img src={bg} alt={`Filter ${count + 1}`} />
                </div>
              ))}

            {/* {[StepsEnum.SELECT_SCENE, StepsEnum.SELECT_FILTER].includes(stepNum) &&
              stepOptions[stepNum]?.options?.map((bg, count) => (
                <Styled.Option
                  key={`${stepNum === StepsEnum.SELECT_SCENE ? 'background' : 'filter'}-option-${count}`}
                  selected={stepOptions[stepNum].selected === count}
                  onClick={() => stepOptions[stepNum].setSelected?.(count)}
                >
                  <img src={bg} alt={`${stepNum === StepsEnum.SELECT_SCENE ? 'Background' : 'Filter'} ${count + 1}`} />
                </Styled.Option>
              ))} */}
          </Styled.Options>

          {stepNum === StepsEnum.PHOTO_CAPTURE && (
            <Styled.Countdown style={{ top: `${(webcamConstraints.width || 0) + 70}px` }}>
              <Styled.CountdownItem selected={takePictureCountdown === 3}>3</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 2}>2</Styled.CountdownItem>
              <Styled.CountdownItem selected={takePictureCountdown === 1}>1</Styled.CountdownItem>
            </Styled.Countdown>
          )}

          {stepNum === StepsEnum.SELECT_BADGES && <Styled.CameraFlash />}

          {!isOnline && stepNum === StepsEnum.DOWNLOAD && (
            <Styled.ShowQRCode style={{ top: `${(webcamConstraints.width || 0) + 220}px` }}>
              <h2 style={{ textAlign: 'center' }}>
                Experience Offline
                <br />
                Cannot download selfie
              </h2>
            </Styled.ShowQRCode>
          )}

          {isOnline && saveFailed && stepNum === StepsEnum.DOWNLOAD && (
            <div style={{ top: `${(webcamConstraints.width || 0) + 220}px` }}>
              <h2 style={{ textAlign: 'center' }}>Save Failed</h2>
              <Button onClick={retrySave} label='Retry' />
            </div>
          )}

          {!saveFailed && isOnline && stepNum === StepsEnum.DOWNLOAD && !pictureReady && (
            <Styled.LoadingQRCode style={{ top: `${(webcamConstraints.width || 0) + 240}px` }}>
              <Loader color={palette.secondary.main} size={200} />
            </Styled.LoadingQRCode>
          )}

          {!saveFailed && isOnline && stepNum === StepsEnum.DOWNLOAD && pictureReady && (
            <Styled.ShowQRCode style={{ top: `${(webcamConstraints.width || 0) + 220}px` }}>
              <QRCode url={url} />
              <h2>
                To download your <em>selfie</em>
              </h2>
            </Styled.ShowQRCode>
          )}
        </Styled.Container>
      )}
      <Styled.FilterImage src={SnoutElephant} id={'SnoutElephant'} />
      <Styled.FilterImage src={HeadElephant} id='HeadElephant' />
      <Styled.FilterImage src={EarLeftElephant} id='EarLeftElephant' />
      <Styled.FilterImage src={EarRightElephant} id='EarRightElephant' />

      <Styled.FilterImage src={SnoutDinosaur} id={'SnoutDinosaur'} />
      <Styled.FilterImage src={JawDinosaur} id='JawDinosaur' />
      <Styled.FilterImage src={EarLeftDinosaur} id='EarLeftDinosaur' />
      <Styled.FilterImage src={EarRightDinosaur} id='EarRightDinosaur' />
      <Styled.FilterImage src={HeadDinosaur} id='HeadDinosaur' />

      <Styled.FilterImage src={JawTiger} id='JawTiger' />
      <Styled.FilterImage src={SnoutTiger} id={'SnoutTiger'} />
      <Styled.FilterImage src={HeadTiger} id='HeadTiger' />
    </Layout>
  );
};

export default PhotoBooth;
