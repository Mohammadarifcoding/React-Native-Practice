import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const CircleProgress = ({ size = 110, strokeWidth = 10, progress = 50 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset = circumference - (progress / 100) * circumference;
  return (
    <View className="">
      <View className="items-center justify-center">
        <Svg width={size} height={size}>
          {/* Background Circle */}
          <Circle
            stroke="#8764FF"
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />

          {/* Progress Circle */}
          <Circle
            stroke="#ffffff"
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-45"
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>

        <View className="absolute">
          <Text className="text-xl font-bold text-white">{progress}%</Text>
        </View>
      </View>
    </View>
  );
};

export default CircleProgress;
