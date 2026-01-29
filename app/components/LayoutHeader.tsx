import { router } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import NotificationStatus from './NotificationStatus';

const LayoutHeader = ({ title = 'Test Title' }: { title: string }) => {
  return (
    <View className="px-4 flex justify-between flex-row py-4">
      <TouchableOpacity
        onPress={() => {
          router.back();
        }}
        className="flex-1 flex flex-row justify-start"
        style={{ alignSelf: 'flex-start' }}
      >
        <View style={{ position: 'relative' }}>
          <Image
            source={require('@/assets/images/tabs/arrow-left.png')}
            style={{ width: 36, height: 36, borderRadius: 20 }}
          />
        </View>
      </TouchableOpacity>
      <Text className="text-2xl text-center font-bold flex-1">{title}</Text>
      <View className="flex-1 flex flex-row justify-end">
        <NotificationStatus status={true} />
      </View>
    </View>
  );
};
export default LayoutHeader;
