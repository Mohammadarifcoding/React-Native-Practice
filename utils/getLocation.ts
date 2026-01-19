import getStorage from "@/lib/useStorage";
import * as Location from "expo-location";
import { Alert, Linking, Platform } from "react-native";

const PERMISSION_KEY = "location_access";

export async function getLocation(
  handleAskLater?: () => void
): Promise<Location.LocationObject | null> {
  const storedPermission = await getStorage().getItem(PERMISSION_KEY);

  // Ask permission only if we haven't decided before
  if (storedPermission !== "granted") {
    const { status } = await Location.requestForegroundPermissionsAsync();
    await getStorage().setItem(PERMISSION_KEY, status);

    if (status !== "granted") {
      Alert.alert(
        "Permission Denied",
        "Location permission is required to show you personalized events. You can enable it later in your device settings.",
        [
          {
            text: "Cancel",
            style: "cancel",
            onPress: handleAskLater,
          },
          {
            text: "Open Settings",
            onPress: () => {
              if (Platform.OS === "ios") {
                Linking.openURL("app-settings:");
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
      return null;
    }

    Alert.alert(
      "Success",
      "Location access granted! You can now discover events near you.",
      [{ text: "OK" }]
    );
  }

  // Always fetch fresh location if permission is granted
  return await Location.getCurrentPositionAsync({
    accuracy:
      Platform.OS === "android"
        ? Location.Accuracy.Low
        : Location.Accuracy.Balanced,
  });
}
