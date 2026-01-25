import Entypo from '@expo/vector-icons/Entypo';
import React from 'react';
import { Text, View } from 'react-native';
import { s } from 'react-native-size-matters';
import ProgressBar from './ProgressBar';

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
      <View className="bg-[#E7F3FF] p-6 rounded-xl w-[280px] ">
        <View className="bg-[#FFE4F2] p-2 rounded-xl absolute right-3 top-3">
          <Entypo name="briefcase" size={20} color="#F478B8" />
        </View>
        <Text className="text-[#6E6A7C] font-medium ">Office Project</Text>
        <Text
          className="text-2xl font-medium "
          style={{
            marginTop: s(15),
            marginBottom: s(15),
          }}
        >
          Grocery shopping app design
        </Text>

        <ProgressBar />
      </View>
    </View>
  );
};

export default TaskListSection;
