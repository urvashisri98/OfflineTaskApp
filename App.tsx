import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './src/app/store';
import AppNavigator from './src/navigation/AppNavigator';
import { useNetworkSync } from './src/hooks/useNetworkSync';
import { loadTasksFromStorage } from './src/utils/storage';
import { setTasks } from './src/features/tasks/taskSlice';

function AppContent() {
  useNetworkSync();

  useEffect(() => {
    // Load tasks from storage on app startup
    const loadTasks = async () => {
      const tasks = await loadTasksFromStorage();
      if (tasks.length > 0) {
        store.dispatch(setTasks(tasks));
      }
    };
    loadTasks();
  }, []);

  return <AppNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
