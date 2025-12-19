import NetInfo from '@react-native-community/netinfo';
import { useEffect } from 'react';
import { useAppDispatch } from '../app/store';
import { syncPendingTasks } from '../features/tasks/taskThunks';

export const useNetworkSync = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const checkInitialNetwork = async () => {
      const netInfo = await NetInfo.fetch();
      if (netInfo.isConnected) {
        dispatch(syncPendingTasks());
      }
    };

    checkInitialNetwork();


    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
     
        dispatch(syncPendingTasks());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);
};
