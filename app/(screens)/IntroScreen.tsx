import FoodLogo from '@/assets/FoodLogo';
import SunImage from '@/assets/SunImage';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const IntroScreen = () => {
  const params = useLocalSearchParams();
  console.log(params, 'params');
  return (
    <SafeAreaView className="flex-1">
      <View className="flex-1 justify-center  items-center">
        <FoodLogo />
        <SunImage
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default IntroScreen;
