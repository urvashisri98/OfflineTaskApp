import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import taskReducer from '../features/tasks/taskSlice';
import { saveTasksToStorage } from '../utils/storage';

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;


store.subscribe(() => {
  const state = store.getState();
  saveTasksToStorage(state.tasks.tasks);
});
