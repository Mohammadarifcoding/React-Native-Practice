import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Button, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { s, vs } from 'react-native-size-matters';
import BackButton from '../components/BackButton';
import SocialSection from '../components/SocialSection';
import UserAvatar from '../components/UserAvatar';

async function save(key, value) {
  await SecureStore.setItemAsync(key, value);
}
async function getValueFor(key) {
  let result = await SecureStore.getItemAsync(key);
  if (result) {
    alert("🔐 Here's your value 🔐 \n" + result);
  } else {
    alert('No values stored under that key.');
  }
}

const storeData = async (value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem('my-key', jsonValue);
  } catch (e) {
    // saving error
  }
};

const getData = async () => {
  try {
    const value = await AsyncStorage.getItem('my-key');
    if (value !== null) {
      return JSON.parse(value);
    }
  } catch (e) {
    // error reading value
  }
};

const ContactUserScreen = async () => {
  return (
    <>
      <SafeAreaView>
        <View
          style={{ marginTop: vs(15), paddingHorizontal: s(2) }}
          className=""
        >
          <View className=" flex justify-between flex-row-reverse items-center px-4">
            <UserAvatar />
            <BackButton />
          </View>
          <Link
            href={{ pathname: '/(screens)/MeditationsPage', params: { id: 1 } }}
          >
            hi
          </Link>
          <View className="px-4 mt-10">
            <Text className="text-3xl font-semibold px-4">Contact Us</Text>
            <Button
              title="Store Data"
              onPress={() => {
                storeData('hello');
              }}
            />
            <Button
              title="Get Data"
              onPress={() => {
                getData().then((res) => console.log(res));
              }}
            />
            <View className="bg-[#F5F5FA] rounded-2xl px-5 border py-8  border-[#E4E6E8] mt-10">
              <Text className="text-xl font-medium">
                Social Media Platforms
              </Text>
              <SocialSection
                icon={
                  <FontAwesome5 name="whatsapp" size={26} color="#1077AF" />
                }
                text="WhatsApp"
              />
              <SocialSection
                icon={<FontAwesome5 name="twitter" size={26} color="#1077AF" />}
                text="Twitter"
              />
              <SocialSection
                icon={
                  <FontAwesome5 name="instagram" size={26} color="#1077AF" />
                }
                text="Instagram"
              />
              <SocialSection
                icon={
                  <FontAwesome5
                    name="snapchat-ghost"
                    size={26}
                    color="#1077AF"
                  />
                }
                text="Snapchat"
              />
              <SocialSection
                icon={<FontAwesome5 name="tiktok" size={26} color="#1077AF" />}
                text="Tiktok"
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
      <StatusBar
        style="dark"
        networkActivityIndicatorVisible
        backgroundColor="#1077AF"
        animated
        translucent
      />
    </>
  );
};

export default ContactUserScreen;
