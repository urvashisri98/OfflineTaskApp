import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task } from './taskTypes';

interface TaskState {
  tasks: Task[];
}

const initialState: TaskState = {
  tasks: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Task>) {
      state.tasks.push(action.payload);
    },
    updateTask(state, action: PayloadAction<Task>) {
      const index = state.tasks.findIndex(t => t.id === action.payload.id);
      if (index !== -1) state.tasks[index] = action.payload;
    },
    updateStatus(state, action) {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) task.syncStatus = action.payload.status;
    },
    setTasks(state, action: PayloadAction<Task[]>) {
      state.tasks = action.payload;
    },
    deleteTask(state, action: PayloadAction<string>) {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
  },
});

export const { addTask, updateTask, updateStatus, setTasks, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;
