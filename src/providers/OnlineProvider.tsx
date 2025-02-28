import OnlineContext from 'src/context/OnlineContext';
import useNetworkStatus from 'src/utils/useNetworkStatus';

export const OnlineProvider: React.FC<{ children: any }> = ({ children }) => {
  const { isOnline } = useNetworkStatus();
  return <OnlineContext.Provider value={{ isOnline }}>{children}</OnlineContext.Provider>;
};
