
import Entypo from '@expo/vector-icons/Entypo';
import { Text, TouchableOpacity } from 'react-native';
import { s } from 'react-native-size-matters';
const BackButton = () => {
    return (
        <TouchableOpacity style={{
            width:s(36),
            height:s(36)
        }} className='rounded-full bg-[#e2e4e7] justify-center flex items-center shadow-sm '>
            <Text>
 <Entypo name="chevron-left" size={s(20)} color="black" />

            </Text>
           
        </TouchableOpacity>
    );
};

export default BackButton;