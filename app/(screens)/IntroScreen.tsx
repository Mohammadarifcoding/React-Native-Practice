import FoodLogo from "@/assets/FoodLogo";
import SunImage from "@/assets/SunImage";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

const IntroScreen = () => {
  return (
    <SafeAreaView className="flex-1">
<View className="flex-1 justify-center  items-center">
     <FoodLogo/>
    <SunImage style={
        {

            position:"absolute",
            bottom:0,
            right:0
        }}/>
    </View> 

    </SafeAreaView>
    
  );
};

export default IntroScreen;
