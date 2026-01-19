import { useSession } from '@/lib/AuthContext';
import { useAuth } from '@/lib/useAuthStore';
import { router } from 'expo-router';
import { useEffect } from 'react';

export function useAuthRedirect() {
  const { setIsOnboarded, logout } = useAuth();
  const { isAuthenticated, isOnboarded, hydrated } = useSession();
  useEffect(() => {
    if (!hydrated) return;
    // setIsOnboarded(false);
    // logout();
    if (!isAuthenticated) {
      if (isOnboarded) {
        router.replace("/(auth)");
      }
      else {
        router.replace("/(onboarding)");
      }
    }
  }, [isAuthenticated, hydrated]);
}
