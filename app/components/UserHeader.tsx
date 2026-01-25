import Ionicons from '@expo/vector-icons/Ionicons';
import React, { Component } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { s } from 'react-native-size-matters';

export default class UserHeader extends Component {
  render() {
    return (
      <View
        style={{
          height: s(70),
        }}
      >
        <View className="flex justify-between flex-row items-center ">
          <View className=" flex flex-row gap-3">
            <Image
              source={require('@/assets/user.jpg')}
              style={{
                width: s(45),
                height: s(45),
                borderRadius: s(25),
              }}
            />
            <View className="text-black">
              <Text className="text-lg">Hello!</Text>
              <Text className="text-2xl font-semibold">Mohammad Arif</Text>
            </View>
          </View>
          <TouchableOpacity className="relative">
            <View
              className="absolute right-1 z-10"
              style={{
                width: 9,
                height: 9,
                borderRadius: 4,
                backgroundColor: '#5F33E1',
              }}
            />
            <Ionicons name="notifications" size={28} color="black" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}
