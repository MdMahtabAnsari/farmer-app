import { createContext, type PropsWithChildren, useState } from "react";
import AuthService, { authService } from "@/appwrite/auth";



interface AuthContextType {
    authService: AuthService;
    isLoggedIn: boolean;
    setIsLoggedIn: (isLoggedIn: boolean) => void;
    isLoading: boolean;
    setIsLoading: (isLoading: boolean) => void;
}

export const AuthContext = createContext<AuthContextType>({
    authService,
    isLoggedIn: false,
    setIsLoggedIn: () => { },
    isLoading: false,
    setIsLoading: () => { },
});

export const AuthProvider = ({ children }: PropsWithChildren) => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const defaultValue: AuthContextType = {
        authService,
        isLoggedIn,
        setIsLoggedIn,
        isLoading,
        setIsLoading,
    };

    return (
        <AuthContext.Provider value={defaultValue}>
            {children}
        </AuthContext.Provider>
    );
};