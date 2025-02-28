import { createContext, useContext } from 'react';

interface IOnlineContext {
  isOnline: boolean;
}

const OnlineContext = createContext<IOnlineContext | undefined>(undefined);

export const useOnlineContext = () => {
  const context = useContext(OnlineContext);
  if (context === undefined) {
    throw new Error('useOnlineContext must be used within a OnlineProvider');
  }
  return context;
};

export default OnlineContext;
