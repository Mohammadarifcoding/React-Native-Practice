import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useReducer } from "react";
import { Platform } from "react-native";

type UseStateHook<T> = [[boolean, T | null], (value: T | null) => void];

function useAsyncState<T>(
  initialValue: [boolean, T | null] = [true, null]
): UseStateHook<T> {
  return useReducer(
    (
      state: [boolean, T | null],
      action: T | null = null
    ): [boolean, T | null] => [false, action],
    initialValue
  ) as UseStateHook<T>;
}

/* ------------------------------------------------------ */
/*  🌟 Cross-platform Storage Adapter (getItem/setItem)   */
/* ------------------------------------------------------ */

export function getStorage() {
  if (Platform.OS === "web") {
    return {
      getItem: async (key: string) => {
        try {
          return localStorage.getItem(key);
        } catch (e) {
          console.error("LocalStorage getItem error:", e);
          return null;
        }
      },
      setItem: async (key: string, value: string) => {
        try {
          localStorage.setItem(key, value);
        } catch (e) {
          console.error("LocalStorage setItem error:", e);
        }
      },
      removeItem: async (key: string) => {
        try {
          localStorage.removeItem(key);
        } catch (e) {
          console.error("LocalStorage removeItem error:", e);
        }
      },
    };
  }

  // Native (iOS/Android → AsyncStorage)
  return {
    getItem: async (key: string) => {
      try {
        return await AsyncStorage.getItem(key);
      } catch (e) {
        console.error("AsyncStorage getItem error:", e);
        return null;
      }
    },
    setItem: async (key: string, value: string) => {
      try {
        await AsyncStorage.setItem(key, value);
      } catch (e) {
        console.error("AsyncStorage setItem error:", e);
      }
    },
    removeItem: async (key: string) => {
      try {
        await AsyncStorage.removeItem(key);
      } catch (e) {
        console.error("AsyncStorage removeItem error:", e);
      }
    },
  };
}

/* ------------------------------------------------------ */
/*  🌟 Public setter for this hook only                  */
/* ------------------------------------------------------ */

export async function setStorageItemAsync(
  key: string,
  value: string | null
): Promise<void> {
  const storage = getStorage();

  if (value === null) {
    await storage.removeItem(key);
  } else {
    await storage.setItem(key, value);
  }
}

/* ------------------------------------------------------ */
/*  🌟 Hook: useStorageState                             */
/* ------------------------------------------------------ */

export function useStorageState(key: string): UseStateHook<string> {
  const [state, setState] = useAsyncState<string>();

  useEffect(() => {
    const load = async () => {
      const storage = getStorage();

      try {
        const value = await storage.getItem(key);
        setState(value);
      } catch (e) {
        console.error("Storage load error:", e);
        setState(null);
      }
    };

    load();
  }, [key]);

  const setValue = useCallback(
    (value: string | null) => {
      setState(value);
      setStorageItemAsync(key, value);
    },
    [key]
  );

  return [state, setValue];
}

export default getStorage;
