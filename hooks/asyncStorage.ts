import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

interface UseAsyncStorageReturn<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  setItem: (value: T) => Promise<void>;
  mergeItem: (value: Partial<T>) => Promise<void>;
  addToArray: (value: T) => Promise<void>;
  removeFromArray: (
    predicate: (item: T extends (infer U)[] ? U : never) => boolean,
  ) => Promise<void>;
  clear: () => Promise<void>;
  removeItem: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useAsyncStorage<T>(
  key: string,
  initialValue: T | null = null,
): UseAsyncStorageReturn<T> {
  const [data, setData] = useState<T | null>(initialValue);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const jsonValue = await AsyncStorage.getItem(key);
      if (jsonValue !== null) {
        setData(JSON.parse(jsonValue));
      } else {
        setData(initialValue);
      }
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  const setItem = useCallback(
    async (value: T) => {
      try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
        setData(value);
      } catch (err) {
        setError(err as Error);
        throw err;
      }
    },
    [key],
  );

  const mergeItem = useCallback(
    async (value: Partial<T>) => {
      try {
        const existing = await AsyncStorage.getItem(key);
        const parsed: T = existing ? JSON.parse(existing) : ({} as T);

        const updated = { ...parsed, ...value };
        await AsyncStorage.setItem(key, JSON.stringify(updated));
        setData(updated);
      } catch (err) {
        setError(err as Error);
        throw err;
      }
    },
    [key],
  );

  /**
   * 🔥 Add item to array key
   */
  const addToArray = useCallback(
    async (value: T) => {
      try {
        const existing = await AsyncStorage.getItem(key);
        const parsed = existing ? JSON.parse(existing) : [];

        if (!Array.isArray(parsed)) {
          throw new Error('Stored data is not an array');
        }

        const updated = [...parsed, value] as T;

        await AsyncStorage.setItem(key, JSON.stringify(updated));
        setData(updated);
      } catch (err) {
        setError(err as Error);
        throw err;
      }
    },
    [key],
  );

  /**
   * 🔥 Remove item from array using predicate
   */
  const removeFromArray = useCallback(
    async (predicate: (item: any) => boolean) => {
      try {
        const existing = await AsyncStorage.getItem(key);
        const parsed = existing ? JSON.parse(existing) : [];

        if (!Array.isArray(parsed)) {
          throw new Error('Stored data is not an array');
        }

        const updated = parsed.filter((item: any) => !predicate(item)) as T;

        await AsyncStorage.setItem(key, JSON.stringify(updated));
        setData(updated);
      } catch (err) {
        setError(err as Error);
        throw err;
      }
    },
    [key],
  );

  const removeItem = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(key);
      setData(null);
    } catch (err) {
      setError(err as Error);
      throw err;
    }
  }, [key]);

  const clear = useCallback(async () => {
    try {
      await AsyncStorage.clear();
      setData(null);
    } catch (err) {
      setError(err as Error);
      throw err;
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    loading,
    error,
    setItem,
    mergeItem,
    addToArray,
    removeFromArray,
    removeItem,
    clear,
    refresh: loadData,
  };
}
