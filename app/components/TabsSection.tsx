import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const TabsSection = ({
  tabs,
  setSelect,
  selected,
}: {
  tabs?: string[];
  setSelect?: (index: number) => void;
  selected?: number;
}) => {
  const [activeTab, setActiveTab] = useState(selected || 1);
  const tabsData = tabs || ['Tab 1', 'Tab 2'];

  return (
    <View className="bg-[#F5F5F4] p-2 border border-gray-200 rounded-xl my-3  flex flex-row gap-2">
      {tabsData.map((tab, index) => (
        <TouchableOpacity
          onPress={() => {
            setActiveTab(index);
            if (setSelect) setSelect(index);
          }}
          key={index}
          className={`flex-1 ${activeTab === index ? 'bg-[#1077AF] ' : 'bg-[#F5F5F4] '} rounded-lg`}
        >
          <Text
            className={` py-3 rounded-lg  text-center ${activeTab === index ? ' text-white' : 'text-gray-800'}`}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TabsSection;
