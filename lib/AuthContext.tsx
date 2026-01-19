/*
    File: SessionProvider
    Description: Thin context wrapper around Zustand auth store.
    Provides always-up-to-date auth state, no routing logic.
*/

"use client";

import { User } from "@/types/user";
import { createContext, useContext, type PropsWithChildren } from "react";
import { useAuth } from "./useAuthStore";

type SessionContextValue = {
    login: (user: User) => void;
    logout: () => void;
    isAuthenticated: boolean;
    isOnboarded: boolean;
    user: User | null;
    hydrated: boolean;
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function useSession() {
    const value = useContext(SessionContext);
    if (!value) {
        throw new Error("useSession must be used inside a <SessionProvider />");
    }
    return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
    // Subscribe directly to Zustand slices so this provider re-renders
    const isAuthenticated = useAuth((state) => state.isAuthenticated);
    const isOnboarded = useAuth((state) => state.isOnboarded);
    const user = useAuth((state) => state.user);
    const hydrated = useAuth((state) => state.hydrated);
    const login = useAuth((state) => state.login);
    const logout = useAuth((state) => state.logout);
    console.log("Updated state");
    const contextValue: SessionContextValue = {
        login,
        logout,
        isAuthenticated,
        isOnboarded,
        user,
        hydrated,
    };

    return (
        <SessionContext.Provider value={contextValue}>
            {children}
        </SessionContext.Provider>
    );
}
