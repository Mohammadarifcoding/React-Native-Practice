import { router, Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { Component } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default class _layout extends Component {
  render() {
    return (
      <SafeAreaView className="flex-1">
        <StatusBar backgroundColor="#5F33E1" />

        <Tabs
          screenOptions={{
            tabBarShowLabel: false,
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#EEE9FF',
              borderTopWidth: 0,
              height: 50,
              borderTopStartRadius: 40,
              borderTopEndRadius: 40,
              paddingTop: 7,
              position: 'absolute',
              left: 16,
              right: 16,
              elevation: 0,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              headerShown: false,
              title: 'Home',
              tabBarIcon: ({ color }) => (
                <Image
                  source={require('@/assets/images/tabs/home.png')}
                  style={{ width: 28, height: 28, borderRadius: 20 }}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="calender"
            options={{
              headerShown: false,
              title: 'Settings',
              tabBarIcon: ({ color }) => (
                <Image
                  source={require('@/assets/images/tabs/calendar.png')}
                  style={{ width: 28, height: 28, borderRadius: 20 }}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="calender2"
            options={{
              headerShown: false,
              title: 'Settings',
              tabBarIcon: ({ color }) => (
                <Image
                  source={require('@/assets/images/tabs/calendar.png')}
                  style={{ width: 28, height: 28, borderRadius: 20 }}
                />
              ),
              tabBarButton: () => null,
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              headerShown: false,
              title: 'Settings',
              tabBarIcon: ({ color }) => (
                <Image
                  source={require('@/assets/images/tabs/document-text.png')}
                  style={{ width: 28, height: 28, borderRadius: 20 }}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="tasks"
            options={{
              headerShown: false,
              title: 'Settings',
              tabBarIcon: ({ color }) => (
                <Image
                  source={require('@/assets/images/tabs/profile-2user.png')}
                  style={{ width: 28, height: 28, borderRadius: 20 }}
                />
              ),
            }}
          />
        </Tabs>
        <View
          style={{
            position: 'absolute',
            bottom: 20, // adjust this to sit above the tab bar
            alignSelf: 'center',
          }}
        >
          <TouchableOpacity
            style={{
              width: 65,
              height: 65,
              borderRadius: 35,
              backgroundColor: '#5F33E1',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 5 },
              shadowOpacity: 0.3,
              shadowRadius: 5,

              elevation: 10, // Android shadow

              borderWidth: 6,
              borderColor: 'rgba(255,255,255,0.8)',
            }}
            onPress={() => router.push('/(screens)/AddTaskScreeen')}
          >
            <Image
              source={require('@/assets/images/tabs/add.png')}
              style={{ width: 28, height: 28, borderRadius: 20 }}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
}
