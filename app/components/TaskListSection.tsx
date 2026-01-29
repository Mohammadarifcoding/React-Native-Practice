import React from 'react';
import { Text, View } from 'react-native';
import TaskCardList from './TaskCardList';

const TaskListSection = ({ taskType = 'In Progress', taskCount = 6 }) => {
  return (
    <View className="py-4 ">
      <View
        className="py-3 flex flex-row items-center gap-1 "
        style={{
          marginBottom: 10,
        }}
      >
        <Text className="font-semibold text-2xl">In Progress </Text>
        <Text className="bg-neutral text-primary w-6 h-6 text-center rounded-full flex justify-center items-center my-auto font-medium">
          {taskCount}
        </Text>
      </View>
      <TaskCardList />
    </View>
  );
};

export default TaskListSection;
