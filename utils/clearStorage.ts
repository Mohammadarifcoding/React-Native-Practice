// utils/clearStorage.ts

import { useAuth } from "@/lib/useAuthStore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

// Add all SecureStore keys you actually use in your app here
const SECURE_STORE_KEYS = [
  "access_token",
  "refresh_token",
  "auth_token",
  // Add any other keys your app uses in SecureStore
];

/**
 * Clears all local storage:
 * - AsyncStorage (all keys)
 * - SecureStore (known keys)
 * - Zustand auth store (persisted + in-memory)
 */
export const clearStorage = async () => {
  try {
    console.log("🧹 Starting storage cleanup...");

    // 1) Clear AsyncStorage (all keys)
    await AsyncStorage.clear();
    console.log("✅ AsyncStorage cleared");

    // 2) Clear SecureStore for known keys
    for (const key of SECURE_STORE_KEYS) {
      try {
        await SecureStore.deleteItemAsync(key);
        console.log(`✅ SecureStore key cleared: ${key}`);
      } catch (e) {
        console.warn(`⚠️ Failed to clear SecureStore key '${key}'`, e);
      }
    }

    // 3) Clear Zustand auth store (persisted + in-memory)
    try {
      // Reset in-memory auth state
      const { logout } = useAuth.getState();
      logout();

      // Clear persisted auth-storage (Zustand persist)
      if (useAuth.persist?.clearStorage) {
        await useAuth.persist.clearStorage();
        console.log("✅ Auth persisted storage cleared");
      }
    } catch (e) {
      console.warn("⚠️ Failed to fully clear auth store", e);
    }

    console.log("✅ All local storage cleared successfully");
  } catch (error) {
    console.error("❌ Error clearing storage:", error);
    throw error;
  }
};
