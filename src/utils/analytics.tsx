import ReactGA from 'react-ga4';

import { msToMins } from './time';

export const endSession = (startTime: number, setStartTime: (val: number | undefined) => void) => {
  ReactGA.event({
    action: 'dwell_time',
    category: 'session',
    value: msToMins(Date.now() - startTime),
  });
  setStartTime(undefined);
};
