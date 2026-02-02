import { Task, TaskTheme } from '@/data/taskData';
import Entypo from '@expo/vector-icons/Entypo';
import React from 'react';
import { Text, View } from 'react-native';
import { s } from 'react-native-size-matters';
import ProgressBar from './ProgressBar';

const TaskCard = ({ data }: { data: Task }) => {
  const getTypeName = (type) => {
    switch (type) {
      case 'work':
        return 'Office Project';
      case 'personal':
        return 'Personal Project';
      case 'study':
        return 'Study Project';
    }
  };

  const getTheme = (type) => {
    return TaskTheme.find((t) => t.name === type);
  };

  return (
    <View
      style={{
        backgroundColor: getTheme(data.type)?.theme,
        borderRadius: s(8),
      }}
      className="p-6 rounded-2xl w-[280px] flex flex-col justify-between"
    >
      {/* Top icon */}
      <View className="bg-[#FFE4F2] p-2 rounded-xl absolute right-4 top-4">
        <Entypo name="briefcase" size={20} color="#F478B8" />
      </View>

      {/* Texts */}
      <View>
        <Text className="text-[#6E6A7C] font-medium">
          {getTypeName(data.type)}
        </Text>
        <Text
          className="text-2xl font-medium"
          style={{ marginTop: s(15), marginBottom: s(15) }}
        >
          {data.title}
        </Text>
      </View>

      {/* ProgressBar at the bottom */}
      <ProgressBar
        progress={data.progress / 100}
        backgroundColor={getTheme(data.type)?.text}
      />
    </View>
  );
};

export default TaskCard;
