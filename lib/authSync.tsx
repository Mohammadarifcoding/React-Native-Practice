import { CustomResponse } from "@/types/api";
import { supabase } from "./supabase";
import { ApiService } from "./useApi";
import { useAuth } from "./useAuthStore";

let isSyncing = false; // <-- Lock here

const syncSession = async () => {
    if (isSyncing) {
        console.log("⏳ syncSession already running, skipping...");
        return;
    }

    isSyncing = true; // Lock engaged
    try {
        const { data } = await supabase.auth.getSession();
        if (!data?.session) {
            console.log("Session not found while syncing");
            useAuth.getState().logout();
            return;
        }

        const session = data.session;
        const user = useAuth.getState().getUser();
        console.log(user?.username);
        if (!user) {
            console.log("access_token: ", session.access_token);
            const res = await ApiService.post<CustomResponse>("/auth/sync", {
                access_token: session.access_token,
                refresh_token: session.refresh_token,
                expires_in: session.expires_in,
                expires_at: session.expires_at,
            });

            if (res.data.payload.user) {
                useAuth.getState().login(res.data.payload.user);
                console.log("Login Successful, Username:", res.data.payload.user.username)
            } else {
                throw new Error("No user data in response");
            }
        }
    } catch (error) {
        console.warn("Error syncing with server. User not obtained!", error);
    } finally {
        isSyncing = false; // Release lock
    }
};

export default syncSession;
