import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import React from 'react';
import { View } from 'react-native';
import { s } from 'react-native-size-matters';
const SocialCircle = () => {
    return (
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
           <FontAwesome5 name="whatsapp" size={26} color="#1077AF" />
        </View>
    );
};

export default SocialCircle;