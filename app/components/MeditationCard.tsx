import { Meditation } from '@/data/MeditationData';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Dimensions, ImageBackground, Text, View } from 'react-native';
import { s } from 'react-native-size-matters';

const phoneWidth = Dimensions.get('window').width;

const cardWith = (phoneWidth - s(23) * 3) / 2;

const MeditationCard = ({ data }: { data: Meditation }) => {
  return (
    <View className=" relative" style={{ height: 160, width: s(cardWith) }}>
      <ImageBackground
        source={{
          uri: data.imageUrl,
        }}
        className="h-full w-full rounded-2xl  overflow-hidden justify-end "
      >
        <LinearGradient
          colors={['transparent', 'rgba(15,11,7,0.9)']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          className="absolute inset-0 "
        />
        <View className=" p-4 ">
          <Text className="text-white text-lg font-semibold">{data.title}</Text>
          <Text
            className="text-white "
            style={{
              fontSize: s(11),
            }}
          >
            {data.date}
          </Text>
        </View>
        {data.isLive && (
          <Text className="text-white absolute top-4 right-4 bg-red-600 py-1.2 px-2 text-sm rounded-full">
            Live
          </Text>
        )}
      </ImageBackground>
    </View>
  );
};

export default MeditationCard;
