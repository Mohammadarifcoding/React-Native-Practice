import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomDateInput from './CustomdateInput';
import CustomTextArea from './CustomTextArea';
import CustomTextInput from './CustomTextInput';
import TaskGroupSelectBottomSheet from './TaskGroupSelectbottomSheet';

const TaskForm = () => {
  const [task, setTask] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
  });

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <View className="mt-3 gap-6">
          <TaskGroupSelectBottomSheet />

          <CustomTextInput
            label="Project Name"
            placeholder="Enter project name"
            value={task.name}
            onChangeText={(name) => setTask({ ...task, name })}
          />

          <CustomTextArea
            label="Description"
            placeholder="Enter project description"
            value={task.description}
            onChangeText={(description) => setTask({ ...task, description })}
          />

          <CustomDateInput
            label="Start Date"
            value={task.startDate}
            onChange={(startDate) => setTask({ ...task, startDate })}
          />

          <CustomDateInput
            label="End Date"
            value={task.endDate}
            onChange={(endDate) => setTask({ ...task, endDate })}
          />
        </View>
      </ScrollView>

      {/* Sticky bottom action */}
      <View className="px-4 pb-4 pt-3 border-t border-gray-200 bg-white">
        <TouchableOpacity className="py-4 rounded-xl bg-primary items-center">
          <Text className="text-white font-semibold">Add Project</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default TaskForm;
