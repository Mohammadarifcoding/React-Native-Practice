import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Linking, Text, TouchableOpacity, View } from 'react-native';
import { s } from 'react-native-size-matters';

const SocialSection = ({text = "Social", icon , href = "https://www.linkedin.com/feed/"}:{text:string, icon?:any, href?:string}) => {
    return (
        <View className='flex flex-row items-center border-b border-[#E4E6E8] py-4'>
                  <View
        style={
            {
                height:s(46),
                width:s(46),
                borderWidth:s(1),
                borderColor:'#E4E6E8'

            }
        }
        className='rounded-full shadow-sm flex justify-center items-center bg-[#fff] '>
           {/* <FontAwesome5 name="whatsapp" size={26} color="#1077AF" /> */}
           {icon}
        </View>
        <Text style={{
            marginStart:s(14),
            fontSize:s(12)
        }} className='text-[#8083A3] flex-1'>{text}</Text>
  
            <TouchableOpacity
        onPress={()=>Linking.openURL(href)}
        style={
            {
                height:s(46),
                width:s(46),

            }
        }
        className='rounded-[40] flex justify-center items-center bg-[#1077AF] '>
           <Feather name="send" size={24} color="white" />
        </TouchableOpacity>
        </View>
    );
};

export default SocialSection;