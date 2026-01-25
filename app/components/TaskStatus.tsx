import Entypo from '@expo/vector-icons/Entypo';
import React, { Component } from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { s } from 'react-native-size-matters';
import CircleProgress from './CircleProgress';
export default class TaskStatus extends Component {
  render() {
    return (
      <View className=" w-full bg-primary rounded-xl p-5 flex flex-row items-center relative ">
        <View className="flex gap-10">
          <Text className="text-2xl text-white font-medium">
            Your today’s task {'\n'} almost done!
          </Text>
          <Pressable
            className="bg-secondary p-3 rounded-xl"
            style={{ width: s(85) }}
          >
            <Text className="text-primary font-semibold text-center">
              {' '}
              View Task{' '}
            </Text>
          </Pressable>
        </View>
        <CircleProgress progress={85} />
        <TouchableOpacity className="bg-[#8764FF] px-2 py-1 rounded-lg absolute top-3 right-3">
          <Entypo name="dots-three-horizontal" size={24} color="white" />
        </TouchableOpacity>
      </View>
    );
  }
}
