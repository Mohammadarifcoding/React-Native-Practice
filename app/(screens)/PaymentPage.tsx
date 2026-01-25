import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '../components/BackButton';
import PaymentSection from '../components/PaymentSection';

const PaymentPage = () => {
  return (
    <SafeAreaView className="flex-1 ">
      <View className="flex flex-row gap-6 items-center px-4 pt-8">
        <BackButton /> <Text className="text-xl">Payment</Text>
      </View>
      <PaymentSection />
    </SafeAreaView>
  );
};

export default PaymentPage;
