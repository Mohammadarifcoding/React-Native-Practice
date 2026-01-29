import { tasks } from '@/data/taskData';
import React from 'react';
import { FlatList } from 'react-native';
import TaskCard from './TaskCard';

const TaskCardList = () => {
  return (
    <FlatList
      data={tasks}
      horizontal
      keyExtractor={(task) => task.id.toString()}
      renderItem={({ item }) => <TaskCard data={item} />}
      contentContainerStyle={{ gap: 16 }}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
    />
  );
};
export default TaskCardList;
