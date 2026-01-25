import React, { Component } from 'react';
import { View } from 'react-native';
import Container from '../components/Container';
import TaskListSection from '../components/TaskListSection';
import TaskStatus from '../components/TaskStatus';
import UserHeader from '../components/UserHeader';

export default class HomeScreen extends Component {
  render() {
    return (
      <Container>
        <View className="px-5 flex-1">
          <UserHeader />
          <TaskStatus />
          <TaskListSection />
        </View>
      </Container>
    );
  }
}
