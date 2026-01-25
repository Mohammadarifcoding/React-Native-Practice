import React from 'react';
import { View } from 'react-native';

/**
 * A progress bar component
 * @param {number} progress - a value between 0 and 1 to indicate the progress
 * @returns {JSX.Element} a progress bar element
 */
const ProgressBar = ({ progress = 0.3 }) => {
  return (
    <View
      style={{
        height: 10,
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 10,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          height: '100%',
          width: `${progress * 100}%`, // 0 → 1
          backgroundColor: '#5F33E1',
          borderRadius: 10,
        }}
      />
    </View>
  );
};
export default ProgressBar;
