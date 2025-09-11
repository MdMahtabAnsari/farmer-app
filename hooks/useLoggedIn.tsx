import { useEffect, useContext } from "react";
import { useRouter, usePathname } from "expo-router";
import { AuthContext } from "@/context/auth.context";

export function useLoggedIn() {
    const router = useRouter();
    const pathname = usePathname();
    const { authService, setIsLoggedIn, setIsLoading } = useContext(AuthContext);

    useEffect(() => {
        setIsLoading(true);
        const checkLoggedIn = async () => {
            try {
                const account = await authService.getAccount();
                if (account) {
                    setIsLoggedIn(false);
                    if (pathname.startsWith("/signin") || pathname.startsWith("/signup")) {
                        router.replace("/");
                    }
                } else {
                    setIsLoggedIn(false);
                    if (pathname === "/") {
                        router.replace("/signin");
                    }
                }
            } catch (error) {
                console.error("Error checking logged in status:", error);
                setIsLoggedIn(false);
                if (pathname === "/") {
                    router.replace("/signin");
                }
            } finally {
                setIsLoading(false);
            }
        };

        checkLoggedIn();
    }, [router, pathname, authService, setIsLoggedIn, setIsLoading]);

    return null;
}