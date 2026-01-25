import { VisaIcon } from '@/assets/icons';
import Entypo from '@expo/vector-icons/Entypo';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { s, vs } from 'react-native-size-matters';

const PaymentCard = ({ isSelected = true }) => {
  return (
    <TouchableOpacity className="mt-10" style={{ width: s(85) }}>
      {isSelected && (
        <View
          style={{
            zIndex: 1,
          }}
          className="bg-[#FF7622] right-[-6] rounded-full absolute top-[-8] w-6 h-6 border border-white flex justify-center items-center"
        >
          <Entypo name="check" size={s(12)} color="#fff" />
        </View>
      )}
      <View
        style={{ width: s(85), height: vs(72) }}
        className={`${isSelected && 'border-2 border-[#FF7622]'}  flex justify-center items-center bg-gray-200 rounded-xl`}
      >
        <VisaIcon />
      </View>
      <Text className="mt-2 text-center text-gray-700">Visa</Text>
    </TouchableOpacity>
  );
};

export default PaymentCard;
