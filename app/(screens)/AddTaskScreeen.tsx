import React, { Component } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import LayoutHeader from '../components/LayoutHeader';
import TaskForm from '../components/TaskForm';

export default class AddTaskScreen extends Component {
  render() {
    return (
      <SafeAreaView className="bg-white h-full">
        <LayoutHeader title="Add Project" />
        <TaskForm />
      </SafeAreaView>
    );
  }
}
