import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import BottomSheet, { BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { Portal } from '@gorhom/portal';
import { Check, ChevronDown, Layers } from 'lucide-react-native';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function TaskGroupSelectBottomSheet() {
  const [selectedValue, setSelectedValue] = useState('work');
  const bottomSheetRef = useRef(null);

  const snapPoints = useMemo(() => ['50%'], []);
  const taskGroups = [
    { 
      label: 'Work', 
      value: 'work', 
      color: 'bg-[#E7F3FF]', 
      text: "#0087FF", 
      icon: <Entypo style={{borderRadius: 10}} name="briefcase" size={20} color="#0087FF" /> 
    },
    { 
      label: 'Personal', 
      value: 'personal', 
      color: 'bg-[#FFE9E1]', 
      text: "#FF7D53", 
      icon: <FontAwesome6 style={{borderRadius: 10}} name="circle-user" size={20} color="#FF7D53" /> 
    },
  ];

  const selectedItem = taskGroups.find(item => item.value === selectedValue);

  const handleSelect = useCallback((value) => {
    setSelectedValue(value);
    bottomSheetRef.current?.close();
  }, []);

  const handleOpen = useCallback(() => {
    bottomSheetRef.current?.expand();
  }, []);

  // Backdrop component
  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
        pressBehavior="close"
      />
    ),
    []
  );

  return (
    <>
      {/* Select Button */}
      <TouchableOpacity 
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
        className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-4 mx-4 "
        activeOpacity={0.7}
        onPress={handleOpen}
      >
        {/* Icon Container */}
        <View className={`${selectedItem?.color || 'bg-gray-200'} rounded-xl p-2 mr-3`}>
          {selectedItem?.icon || <Layers size={20} color="white" />}
        </View>

        {/* Text Content */}
        <View className="flex-1">
          <Text className="text-gray-500 text-xs font-medium mb-0.5">
            Task Group
          </Text>
          <Text className="text-gray-900 text-base font-bold">
            {selectedItem?.label || 'Select'}
          </Text>
        </View>

        {/* Dropdown Icon */}
        <ChevronDown size={20} color="#1f2937" />
      </TouchableOpacity>

      {/* Bottom Sheet */}
      <Portal>

 <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: '#ffffff' }}
        handleIndicatorStyle={{ backgroundColor: '#d1d5db', width: 40, height: 4 }}
      >
        <View className="px-6 py-4 border-b border-gray-100">
          <Text className="text-lg font-bold text-gray-900">
            Select Task Group
          </Text>
        </View>

        <BottomSheetFlatList
          data={taskGroups}
          keyExtractor={(item) => item.value}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="flex-row items-center px-6 py-4 border-b border-gray-50"
              onPress={() => handleSelect(item.value)}
              activeOpacity={0.7}
            >
              {/* Icon */}
              <View className={`${item.color} rounded-xl p-2 mr-3`}>
                {item?.icon}
              </View>

              {/* Label */}
              <Text className="flex-1 text-gray-900 text-base font-medium">
                {item.label}
              </Text>

              {/* Check Mark */}
              {selectedValue === item.value && (
                <Check size={20} color="#10b981" />
              )}
            </TouchableOpacity>
          )}
        />
      </BottomSheet>

      </Portal>
     
    </>
  );
}