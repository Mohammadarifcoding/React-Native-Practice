import DateTimePicker from '@react-native-community/datetimepicker';
import { Calendar, ChevronDown } from 'lucide-react-native';
import React, { useState } from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';

export default function CustomDateInput({
  label = 'Start Date',
  value,
  onChange,
  mode = 'date',
  minimumDate,
  maximumDate,
}: {
  label?: string;
  value?: Date;
  onChange?: (date: Date) => void;
  mode?: 'date' | 'time';
  minimumDate?: Date;
  maximumDate?: Date;
}) {
  const [show, setShow] = useState(false);
  const [date, setDate] = useState(value || new Date());

  const handleChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
    if (onChange) {
      onChange(currentDate);
    }
  };

  const formatDate = (date) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };

  return (
    <View>
      {/* Date Input Button */}
      <TouchableOpacity
        style={{
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 2,
          elevation: 2,
        }}
        className="mx-4 bg-white border border-gray-200 rounded-xl px-4 py-3 flex-row items-center"
        onPress={() => setShow(true)}
        activeOpacity={0.7}
      >
        {/* Calendar Icon */}
        <View className="bg-purple-100 rounded-xl p-2.5 mr-3">
          <Calendar size={20} color="#8b5cf6" />
        </View>

        {/* Date Content */}
        <View className="flex-1">
          <Text className="text-gray-500 text-xs font-medium mb-0.5 tracking-wide">
            {label}
          </Text>
          <Text className="text-gray-900 text-base font-bold">
            {formatDate(date)}
          </Text>
        </View>

        {/* Dropdown Icon */}
        <ChevronDown size={20} color="#1f2937" />
      </TouchableOpacity>

      {/* Date Picker */}
      {show && (
        <DateTimePicker
          value={date}
          mode={mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleChange}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
        />
      )}
    </View>
  );
}
