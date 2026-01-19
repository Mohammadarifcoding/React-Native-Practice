/*
    File: NotFound
    description: This component shows the page of a route that doesn't.
    Created By: Shihab
    Created: Nov 12, 2025
    Assigned to: Shihab
*/

import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function NotFound() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-neutral-2 items-center justify-center px-6">
      <Text className="text-primary-500 text-H1 mb-2 font-bold">404</Text>

      <Text className="text-H4 text-neutral-11 text-center mb-4">
        Oops! Page Not Found
      </Text>

      <Text className="text-sub-2 text-neutral-8 text-center mb-8">
        The page you’re looking for doesn’t exist or has been moved.
      </Text>

      <TouchableOpacity
        onPress={() => router.replace("/")}
        className="bg-primary-500 px-6 py-3 rounded-xl active:opacity-80"
      >
        <Text className="text-neutral-1 text-sub-2 font-semibold">
          Go Back Home
        </Text>
      </TouchableOpacity>
    </View>
  );
}
