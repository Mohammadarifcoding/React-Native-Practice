import { getTasks, Task } from '@/hooks/taskStorage';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import TaskCardList from './TaskCardList';

interface TaskListSectionProps {
  taskType?: string;
  taskCount?: number;
}

const TaskListSection: React.FC<TaskListSectionProps> = ({
  taskType = 'In Progress',
  taskCount = 6,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchTasks = async () => {
      const tasks: Task[] = await getTasks();
      setCount(tasks.length);
    };
    fetchTasks();
  }, []);

  return (
    <View className="py-4">
      <View
        className="py-3 flex flex-row items-center gap-1"
        style={{ marginBottom: 10 }}
      >
        <Text className="font-semibold text-2xl">{taskType}</Text>
        <Text className="bg-neutral text-primary w-6 h-6 text-center rounded-full flex justify-center items-center my-auto font-medium">
          {count}
        </Text>
      </View>
      <TaskCardList />
    </View>
  );
};

export default TaskListSection;
