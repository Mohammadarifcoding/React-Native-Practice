// services/taskStorage.ts
import { generateId } from '@/utils/generateId';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Task {
  id: string;
  title: string;
  description: string;
  startDate: string;
  deadline: string;
  type: string;
  progress: number;
}

const TASKS_KEY = 'taskData';

export const getTasks = async (): Promise<Task[]> => {
  try {
    const data = await AsyncStorage.getItem(TASKS_KEY);
    const tasks = data ? JSON.parse(data) : [];
    return Array.isArray(tasks) ? tasks : [];
  } catch (error) {
    console.error('Error reading tasks:', error);
    return [];
  }
};

export const saveTask = async (task: Omit<Task, 'id' | 'progress'>) => {
  try {
    const tasks = await getTasks();
    const newTask: Task = {
      ...task,
      id: generateId(),
      progress: 0,
    };
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify([...tasks, newTask]));
    return newTask;
  } catch (error) {
    console.error('Error saving task:', error);
    throw error;
  }
};
