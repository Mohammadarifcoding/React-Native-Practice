import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Linking, TouchableOpacity } from 'react-native';
import { s } from 'react-native-size-matters';
const SendButton = ({href = "https://www.linkedin.com/feed"}:{href:string}) => {
    return (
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
    );
};

export default SendButton;