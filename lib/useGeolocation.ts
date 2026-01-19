import { Geo } from "@/types/geo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Location from "expo-location";
import { useEffect, useState } from "react";

const STORAGE_KEY = "jk_geolocation";

export default function useGeolocation() {
  const [location, setLocation] = useState<Geo | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<"granted" | "denied" | "undetermined">("undetermined");

  // Load stored location on mount
  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) setLocation(JSON.parse(raw));
    })();
  }, []);

  // Request permission + location
  const requestLocation = async (): Promise<Geo | null> => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setPermissionStatus(status);

    if (status !== "granted") {
      console.log("Permission denied");
      return null;
    }

    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Highest,
    });

    const g: Geo = {
      lat: pos.coords.latitude,
      lng: pos.coords.longitude,
      accuracy: pos.coords.accuracy ?? undefined,
      timestamp: pos.timestamp,
    };

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(g));
    setLocation(g);
    return g;
  };

  const setLocationManually = async (lat: number, lng: number, accuracy?: number) => {
    const g: Geo = { lat, lng, accuracy, timestamp: Date.now() };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(g));
    setLocation(g);
  };

  const clearLocation = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setLocation(null);
  };

  const getStored = async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Geo) : null;
  };

  return {
    location,
    permissionStatus,
    requestLocation,
    setLocationManually,
    clearLocation,
    getStored,
  };
}
