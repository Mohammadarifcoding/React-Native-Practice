interface Task {
  id: string;
  title: string;
  description: string;
  type: 'office' | 'personal' | 'study';
  status: 'todo' | 'in-progress' | 'done';
  deadline: string;
  progress: number;
}

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Finish API integration',
    description: 'Integrate authentication and task APIs',
    type: 'office',
    status: 'in-progress',
    deadline: '2026-02-01',
    progress: 45,
  },
  {
    id: '2',
    title: 'Study React Native animations',
    description: 'Learn LayoutAnimation and Reanimated basics',
    type: 'study',
    status: 'todo',
    deadline: '2026-02-05',
    progress: 30,
  },
  {
    id: '3',
    title: 'Submit project report',
    description: 'Finalize and submit the semester project',
    type: 'study',
    status: 'done',
    deadline: '2026-01-20',
    progress: 90,
  },
  {
    id: '4',
    title: 'Gym workout',
    description: 'Leg day + cardio',
    type: 'personal',
    status: 'in-progress',
    deadline: '2026-01-26',
    progress: 63,
  },
  {
    id: '5',
    title: 'Plan team meeting',
    description: 'Prepare agenda and slides',
    type: 'office',
    status: 'todo',
    deadline: '2026-01-30',
    progress: 60,
  },
];

const TaskTheme = [
  {
    name: 'office',
    theme: '#E7F3FF',
    text: '#0087FF',
  },
  {
    name: 'personal',
    theme: '#FFE9E1',
    text: '#FF7D53',
  },
  {
    name: 'study',
    theme: '#EDE4FF',
    text: '#9260F4',
  },
];

const statusTheme = [
  {
    name: 'todo',
    theme: '#EDE8FF',
    text: '#5F33E1',
  },
  {
    name: 'in-progress',
    theme: '#FFE9E1',
    text: '#FF7D53',
  },
  {
    name: 'done',
    theme: '#E3F2FF',
    text: '#0087FF',
  },
];

export { statusTheme, Task, TaskTheme };
