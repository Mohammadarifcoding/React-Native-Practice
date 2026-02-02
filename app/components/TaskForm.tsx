// TaskForm.tsx
import { saveTask } from '@/hooks/taskStorage';
import React, { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import CustomTextArea from './CustomTextArea';
import CustomTextInput from './CustomTextInput';
import CustomDateInput from './CustomdateInput';
import TaskGroupSelectBottomSheet from './TaskGroupSelectbottomSheet';

const TaskForm = () => {
  const [task, setTask] = useState({
    title: '',
    description: '',
    startDate: new Date().toISOString(),
    deadline: new Date().toISOString(),
    type: 'work',
  });

  const handleSave = async () => {
    // Validation
    if (!task.title.trim()) {
      Alert.alert('Validation Error', 'Title is required.');
      return;
    }
    if (new Date(task.deadline) < new Date(task.startDate)) {
      Alert.alert('Validation Error', 'Deadline cannot be before start date.');
      return;
    }

    try {
      const savedTask = await saveTask(task);
      console.log('Task saved:', savedTask);

      // Reset form
      setTask({
        title: '',
        description: '',
        startDate: new Date().toISOString(),
        deadline: new Date().toISOString(),
        type: 'work',
      });

      Keyboard.dismiss();
      Alert.alert('Success', 'Task saved successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save task.');
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <View className="mt-3 gap-6">
          <TaskGroupSelectBottomSheet
            selectedValue={task.type}
            setSelectedValue={(data: string) =>
              setTask((prev) => ({ ...prev, type: data }))
            }
          />

          <CustomTextInput
            label="Project Name"
            placeholder="Enter project name"
            value={task.title}
            onChangeText={(title) => setTask((prev) => ({ ...prev, title }))}
          />

          <CustomTextArea
            label="Description"
            placeholder="Enter project description"
            value={task.description}
            onChangeText={(description) =>
              setTask((prev) => ({ ...prev, description }))
            }
          />

          <CustomDateInput
            label="Start Date"
            value={new Date(task.startDate)}
            onChange={(startDate) =>
              setTask((prev) => ({
                ...prev,
                startDate: startDate.toISOString(),
              }))
            }
          />

          <CustomDateInput
            label="End Date"
            value={new Date(task.deadline)}
            onChange={(deadline) =>
              setTask((prev) => ({ ...prev, deadline: deadline.toISOString() }))
            }
          />
        </View>
      </ScrollView>

      <View className="px-4 pb-4 pt-3 border-t border-gray-200 bg-white">
        <TouchableOpacity
          onPress={handleSave}
          className="py-4 rounded-xl bg-primary items-center"
        >
          <Text className="text-white font-semibold">Add Project</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default TaskForm;
