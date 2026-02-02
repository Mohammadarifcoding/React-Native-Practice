import React from 'react';
import { Text, TextInput, View } from 'react-native';

export default function CustomTextInput({
  label = 'Project Name',
  placeholder = 'Enter project name',
  value,
  onChangeText,
  ...props
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
}) {
  return (
    <View
      style={{
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
      }}
      className="mx-4 bg-white border border-gray-200 rounded-xl px-4 py-3"
    >
      {/* Label */}
      <Text className="text-gray-500 text-[10px] font-medium mb-1 tracking-wide">
        {label}
      </Text>

      {/* Text Input */}
      <TextInput
        className="bg-white text-gray-900 text-base py-0 px-0 font-medium "
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        value={value}
        onChangeText={onChangeText}
        {...props}
      />
    </View>
  );
}
