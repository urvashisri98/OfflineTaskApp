import { AppDispatch, RootState } from '../../app/store';
import { updateStatus } from './taskSlice';

export const syncPendingTasks =
  () => async (dispatch: AppDispatch, getState: () => RootState) => {
    const { tasks } = getState().tasks;

    for (const task of tasks) {
      if (task.syncStatus === 'PENDING' || task.syncStatus === 'FAILED') {
        dispatch(updateStatus({ id: task.id, status: 'SYNCED' }));
      }
    }
  };
