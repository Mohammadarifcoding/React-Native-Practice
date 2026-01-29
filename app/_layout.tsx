/*
    File: Root Layout container
    description: Manages Auth routing .
    Created By: Shihab
    Created: Nov 13, 2025
    Assigned to: Nafis
*/

'use client';

import { Stack } from 'expo-router';
// import { useEffect } from "react";
import { PortalProvider } from '@gorhom/portal';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import '../global.css';

export default function RootLayout() {
  // Uncomment this to clear storage on every app launch (dev only!)

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PortalProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right', // or 'fade', 'slide_from_bottom'
            contentStyle: { backgroundColor: 'white' },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="(screens)/AddTaskScreeen"
            options={{
              headerShown: false,
              presentation: 'card',
              animation: 'slide_from_right',
            }}
          />
        </Stack>
      </PortalProvider>
    </GestureHandlerRootView>
  );
}

// Create a new component that can access the SessionProvider context later.
