import { useFonts } from 'expo-font';
import { SplashScreen } from 'expo-router';
import { useEffect } from 'react';
import { useAuth } from './useAuthStore';


SplashScreen.preventAutoHideAsync();

export function SplashScreenController() {
    const { hydrated } = useAuth.getState();
    const [fontsLoaded, fontError] = useFonts({
        "Switzer-Variable": require("../assets/fonts/TTF/Switzer-Variable.ttf"),
        "Switzer-VariableItalic": require("../assets/fonts/TTF/Switzer-VariableItalic.ttf"),
        "Switzer-Thin": require("../assets/fonts/OTF/Switzer-Thin.otf"),
        "Switzer-ThinItalic": require("../assets/fonts/OTF/Switzer-ThinItalic.otf"),
        "Switzer-Extralight": require("../assets/fonts/OTF/Switzer-Extralight.otf"),
        "Switzer-ExtralightItalic": require("../assets/fonts/OTF/Switzer-ExtralightItalic.otf"),
        "Switzer-Light": require("../assets/fonts/OTF/Switzer-Light.otf"),
        "Switzer-LightItalic": require("../assets/fonts/OTF/Switzer-LightItalic.otf"),
        "Switzer-Regular": require("../assets/fonts/OTF/Switzer-Regular.otf"),
        "Switzer-Italic": require("../assets/fonts/OTF/Switzer-Italic.otf"),
        "Switzer-Medium": require("../assets/fonts/OTF/Switzer-Medium.otf"),
        "Switzer-MediumItalic": require("../assets/fonts/OTF/Switzer-MediumItalic.otf"),
        "Switzer-Semibold": require("../assets/fonts/OTF/Switzer-Semibold.otf"),
        "Switzer-SemiboldItalic": require("../assets/fonts/OTF/Switzer-SemiboldItalic.otf"),
        "Switzer-Bold": require("../assets/fonts/OTF/Switzer-Bold.otf"),
        "Switzer-BoldItalic": require("../assets/fonts/OTF/Switzer-BoldItalic.otf"),
        "Switzer-Extrabold": require("../assets/fonts/OTF/Switzer-Extrabold.otf"),
        "Switzer-ExtraboldItalic": require("../assets/fonts/OTF/Switzer-ExtraboldItalic.otf"),
        "Switzer-Black": require("../assets/fonts/OTF/Switzer-Black.otf"),
        "Switzer-BlackItalic": require("../assets/fonts/OTF/Switzer-BlackItalic.otf"),
    });

    useEffect(() => {
        if ((fontsLoaded || fontError) && hydrated) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError, hydrated]);

    if (!fontsLoaded && !fontError) return null;

    return null;
}

