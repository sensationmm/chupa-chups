import { createContext, useContext } from 'react';

interface IAnalyticsContext {
  startTime: number | undefined;
  setStartTime: (val: number | undefined) => void;
  meaningfulSession: boolean;
  setMeaningfulSession: (val: boolean) => void;
}

const AnalyticsContext = createContext<IAnalyticsContext | undefined>(undefined);

export const useAnalyticsContext = () => {
  const context = useContext(AnalyticsContext);
  if (context === undefined) {
    throw new Error('useAnalyticsContext must be used within a AnalyticsContextProvider');
  }
  return context;
};

export default AnalyticsContext;
