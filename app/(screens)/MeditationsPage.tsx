import meditationData from '@/data/MeditationData';
import { useNavigation } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { s, vs } from 'react-native-size-matters';
import MeditationCard from '../components/MeditationCard';
import TabsSection from '../components/TabsSection';

const MeditationsPage = () => {
  const navigation = useNavigation();
  const tabsData = ['Live', 'Recorded'];
  const [selectedTab, setSelectedTab] = useState(0);
  const data = useLocalSearchParams();
  console.log(data, 'params');
  return (
    <SafeAreaView className="flex-1">
      <View
        style={{ marginTop: vs(30), paddingHorizontal: s(2) }}
        className=" px-4 flex-1 "
      >
        <Text className="text-2xl font-semibold ">Meditations</Text>
        <Text className="mt-2 mb-4">
          Explore different types of meditations
        </Text>
        <TabsSection
          tabs={tabsData}
          setSelect={setSelectedTab}
          selected={selectedTab}
        />
        <FlatList
          data={meditationData.filter((item) =>
            selectedTab === 0 ? item.isLive : !item.isLive,
          )}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ gap: 12 }}
          numColumns={2}
          contentContainerStyle={{
            gap: 12,
            justifyContent: 'space-between',
            paddingBottom: vs(24),
          }}
          renderItem={({ item }) => <MeditationCard data={item} />}
        />
      </View>
    </SafeAreaView>
  );
};

export default MeditationsPage;
