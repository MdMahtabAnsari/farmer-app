import { SplashScreen } from 'expo-router';
import { useContext } from 'react';
import { AuthContext } from "@/context/auth.context";

export function SplashScreenController() {
    const { isLoading } = useContext(AuthContext);

    if (!isLoading) {
        SplashScreen.hideAsync();
    }

    return null;
}
