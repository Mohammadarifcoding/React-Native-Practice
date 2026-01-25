import React from 'react';
import { FlatList } from 'react-native';
import { s, vs } from 'react-native-size-matters';
import PaymentCard from './PaymentCard';

const PaymentSection = () => {
  return (
    <FlatList
      keyExtractor={(_, index) => index.toString()}
      data={[1, 2, 3, 5, 64, 434, 4]}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        gap: s(16),
        paddingHorizontal: s(16),
        paddingTop: vs(15),
      }}
      renderItem={(i) => <PaymentCard />}
    />
  );
};

export default PaymentSection;
