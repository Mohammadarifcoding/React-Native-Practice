/*
    File: Root Layout container
    description: Manages Auth routing .
    Created By: Shihab
    Created: Nov 13, 2025
    Assigned to: Nafis
*/

"use client";

// import { clearStorage } from "@/utils/clearStorage";
import { Stack } from "expo-router";
// import { useEffect } from "react";
import "../global.css";

export default function RootLayout() {
  // Uncomment this to clear storage on every app launch (dev only!)
  // useEffect(() => {
  //   if (__DEV__) {
  //     clearStorage();
  //   }
  // }, []);
  return (
        <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(screens)/MeditationsPage" />
    </Stack>
  );
}

// Create a new component that can access the SessionProvider context later.
