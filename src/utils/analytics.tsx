import ReactGA from 'react-ga4';

export const endSession = (startTime: number, setStartTime: (val: number | undefined) => void) => {
  ReactGA.event({
    action: 'dwell_time',
    category: 'session',
    value: Date.now() - startTime,
  });
  setStartTime(undefined);
};
