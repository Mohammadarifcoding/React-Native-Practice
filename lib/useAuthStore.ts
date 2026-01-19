import { User } from "@/types/user";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { supabase } from "./supabase";
import { getStorage } from "./useStorage";
interface AuthState {
  isAuthenticated: boolean;
  isOnboarded: boolean;
  user: User | null;
  hydrated: boolean;
  login: (user: User) => void;
  logout: () => void;
  getUser: () => User | null;
  setUser: (user: User) => void;
  setIsOnboarded: (val: boolean) => void;
  setIsAuthenticated: (val: boolean) => void;
  setHydrated: (val: boolean) => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      isOnboarded: false,
      user: null,
      hydrated: false,

      login: (user: User) => {
        set({ isAuthenticated: true, user });
      },

      logout: () => {
        set({ isAuthenticated: false, user: null });
        supabase.auth.signOut().catch(console.warn);
      },
      setUser: (user) => set({ user }),
      getUser: () => get().user,
      setIsOnboarded: (val) => set({ isOnboarded: val }),
      setIsAuthenticated: (val) => set({ isAuthenticated: val }),
      setHydrated: (val) => set({ hydrated: val })
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => getStorage()),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
        console.log("🔄 Zustand hydration complete");
      },
    }
  )
);
