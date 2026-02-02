import React from 'react';
import { Text, TextInput, View } from 'react-native';

export default function CustomTextArea({
  label = 'Description',
  placeholder = 'Enter description',
  value,
  onChangeText,
  numberOfLines = 5,
  maxLength = 500,
  showCounter = true,
  ...props
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  numberOfLines?: number;
  maxLength?: number;
  showCounter?: boolean;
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
      <Text className="text-gray-500 text-xs font-medium mb-2 tracking-wide">
        {label}
      </Text>

      {/* Text Area Input */}
      <TextInput
        className="bg-white text-gray-900 text-base py-0 px-0 font-medium"
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        value={value}
        onChangeText={onChangeText}
        multiline={true}
        numberOfLines={numberOfLines}
        textAlignVertical="top"
        style={{ minHeight: 100 }}
        maxLength={maxLength}
        {...props}
      />

      {/* Character Counter */}
      {showCounter && maxLength && (
        <Text className="text-gray-400 text-xs mt-2 text-right">
          {value?.length || 0} / {maxLength}
        </Text>
      )}
    </View>
  );
}
