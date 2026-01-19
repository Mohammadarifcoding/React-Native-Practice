import { Image, StyleSheet } from "react-native";
import { s } from 'react-native-size-matters';

const UserAvatar = () => {
    return (
        <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg-2qNDouw0DXI0dlrLnfbhvQEb7bt36cJkg&s"}}
        style={styles.image}
        className=" rounded-full"
        />
    );
};


const styles = StyleSheet.create({
    image:{
     height:s(40),
     width:s(40)
    }
});
export default UserAvatar;