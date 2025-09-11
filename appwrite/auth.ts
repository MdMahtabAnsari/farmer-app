import { account, ID } from "@/lib/configs/appwrite.config";
import { AuthSchemaType } from "@/lib/schema/auth.schema";
import { Account } from "react-native-appwrite";

class AuthService {
    private account: Account;

    constructor() {
        this.account = account;
    }

    async createAccount(data: AuthSchemaType) {
        try {
            const { email, password } = data;
            const response = await this.account.create(
                ID.unique(),
                email,
                password
            );
            return response;
        } catch (error) {
            console.error("Error creating account:", error);
            throw error;
        }
    }

    async getAccount() {
    try {
        const response = await this.account.get();
        return response;
    } catch (error: any) {
        // If error is "missing scope (account)", treat as not logged in
        if (
            error.message &&
            error.message.includes("missing scope (account)")
        ) {
            return null;
        }
        console.error("Error getting account:", error);
        throw error;
    }
}
    async login(data: AuthSchemaType) {
        try {
            const { email, password } = data;
            const response = await this.account.createEmailPasswordSession(
                email,
                password
            );
            return response;
        } catch (error) {
            console.error("Error logging in:", error);
            throw error;
        }
    }

    async logout() {
        try {
            const response = await this.account.deleteSession("current");
            return response;
        } catch (error) {
            console.error("Error logging out:", error);
            throw error;
        }
    }
}

export const authService = new AuthService();
export default AuthService
