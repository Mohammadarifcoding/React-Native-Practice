import { createClient, processLock } from "@supabase/supabase-js";
import * as SecureStore from "expo-secure-store";
import { AppState, Platform } from "react-native";
import "react-native-url-polyfill/auto";

/* --------------------------------------------------------- */
/* 🌟 Storage Adapters                                       */
/* --------------------------------------------------------- */

// Web → localStorage (sync and built-in)
const webStorage = {
  getItem: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: any) => {
    try {
      localStorage.setItem(key, value);
    } catch { }
  },
  removeItem: (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch { }
  },
};

// Mobile → SecureStore adapter (async → wrapped like sync)
const secureStoreAdapter = {
  getItem: async (key: string) => {
    return await SecureStore.getItemAsync(key);
  },
  setItem: async (key: string, value: any) => {
    await SecureStore.setItemAsync(key, value);
  },
  removeItem: async (key: string) => {
    await SecureStore.deleteItemAsync(key);
  },
};

// Supabase needs the SAME interface, so
const storage = Platform.OS === "web" ? webStorage : secureStoreAdapter;

/* --------------------------------------------------------- */
/* 🔗 Create Supabase Client                                 */
/* --------------------------------------------------------- */

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === "web",
    lock: processLock,
  },
});

/* --------------------------------------------------------- */
/* 🔄 Auto Refresh Handling (React Native)                   */
/* --------------------------------------------------------- */

if (Platform.OS !== "web") {
  supabase.auth.startAutoRefresh(); // manually required

  let prev = AppState.currentState;

  AppState.addEventListener("change", (state) => {
    if (state === "active" && prev !== "active") {
      supabase.auth.startAutoRefresh();
    }

    if (["inactive", "background"].includes(state) && prev === "active") {
      supabase.auth.stopAutoRefresh();
    }

    prev = state;
  });
}

/* --------------------------------------------------------- */
/* 📡 Global Auth Listener                                   */
/* --------------------------------------------------------- */
supabase.auth.onAuthStateChange((event, session) => {
  console.log("Auth event:", event);
});
