import { useState } from 'react';

import AnalyticsContext from 'src/context/AnalyticsContext';

export const AnalyticsProvider: React.FC<{ children: any }> = ({ children }) => {
  const [startTime, setStartTime] = useState<number>();

  return <AnalyticsContext.Provider value={{ setStartTime, startTime }}>{children}</AnalyticsContext.Provider>;
};
