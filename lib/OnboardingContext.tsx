import { createContext, useContext } from "react";
export type OnboardingContextType = {
  step: number;
  next: (fn?: () => boolean | Promise<boolean>) => void;
  back: () => void;
};
export const OnboardingContext = createContext<OnboardingContextType | null>(
  null
);

export const useOnboarding = () => {
  const ctx = useContext(OnboardingContext);
  if (!ctx)
    throw new Error("useOnboarding must be used inside onboarding layout");
  return ctx;
};
