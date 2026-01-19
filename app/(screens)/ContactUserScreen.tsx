import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { s, vs } from "react-native-size-matters";
import BackButton from "../components/BackButton";
import SocialSection from "../components/SocialSection";
import UserAvatar from "../components/UserAvatar";


const ContactUserScreen = () => {
    return (
        <SafeAreaView>
             <View  style={{marginTop:vs(15), paddingHorizontal:s(2)}} className="">

            <View className=" flex justify-between flex-row-reverse items-center px-4">
           <UserAvatar/>
           <BackButton/>
        </View>
        <View className="px-4 mt-10">
              <Text className="text-3xl font-semibold px-4">Contact Us</Text>
            <View className="bg-[#F5F5FA] rounded-2xl px-5 border py-8  border-[#E4E6E8] mt-10">
                <Text className="text-xl font-medium">Social Media Platforms</Text>
<SocialSection icon={<FontAwesome5 name="whatsapp" size={26} color="#1077AF"  />} text="WhatsApp" />
<SocialSection icon={<FontAwesome5 name="twitter" size={26} color="#1077AF"  />} text="Twitter" />
<SocialSection icon={<FontAwesome5 name="instagram" size={26} color="#1077AF"  />} text="Instagram" />
<SocialSection icon={<FontAwesome5 name="snapchat-ghost" size={26} color="#1077AF"  />} text="Snapchat" />
<SocialSection icon={<FontAwesome5 name="tiktok" size={26} color="#1077AF"  />} text="Tiktok" />

        </View>
        </View>
        

        </View>
        
        </SafeAreaView>
       
    );
};

export default ContactUserScreen;