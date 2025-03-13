import { useState } from 'react';

import AnalyticsContext from 'src/context/AnalyticsContext';

export const AnalyticsProvider: React.FC<{ children: any }> = ({ children }) => {
  const [startTime, setStartTime] = useState<number>();
  const [meaningfulSession, setMeaningfulSession] = useState<boolean>(false);

  return (
    <AnalyticsContext.Provider value={{ meaningfulSession, setMeaningfulSession, setStartTime, startTime }}>
      {children}
    </AnalyticsContext.Provider>
  );
};
