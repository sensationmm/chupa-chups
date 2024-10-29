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

export const sanitizePageName = (url: string) => {
  let name: string | Array<string> = url.substring(1);
  name = name.split('-');
  name.map((w) => (w.length > 0 ? w[0].toUpperCase() + w.substring(1) : '')).join(' ');
  return name;
};
