import React, { Component } from 'react';
import { Image, Text, View } from 'react-native';
import { s } from 'react-native-size-matters';
import NotificationStatus from './NotificationStatus';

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
          <NotificationStatus />
        </View>
      </View>
    );
  }
}
