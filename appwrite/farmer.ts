import { database, ID, storage } from "@/lib/configs/appwrite.config";
import { FarmerSchemaType, MediaType } from "@/lib/schema/farmer.schema";
import { Databases, Query, Storage } from "react-native-appwrite";

class FarmerService {
    private storage:Storage;
    private database:Databases;

    constructor() {
        this.storage = storage;
        this.database = database;
    }
    private async uploadMedia(media: MediaType): Promise<string> {
        try {
            const file = await this.storage.createFile(
                process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID!,
                ID.unique(),
                media
            );
            return file.$id;
        } catch (error) {
            console.error("Error uploading media:", error);
            throw error;
        }
    }
    async createFarmer(farmer: FarmerSchemaType) {
        try {
            const mediaId = await this.uploadMedia(farmer.media!);
            const { media, ...farmerData } = farmer;
            const response = await this.database.createDocument(
                process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!,
                process.env.EXPO_PUBLIC_APPWRITE_FARMER_COLLECTION_ID!,
                ID.unique(),
                { ...farmerData, mediaId }
            );
            return response;
        } catch (error) {
            console.error("Error creating farmer:", error);
            throw error;
        }
    }
    async getFarmerById(farmerId: string) {
        try {
            const response = await this.database.getDocument(
                process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!,
                process.env.EXPO_PUBLIC_APPWRITE_FARMER_COLLECTION_ID!,
                farmerId
            );
            return response;
        } catch (error) {
            console.error("Error fetching farmer:", error);
            throw error;
        }
    }

    async isPanCardExists(panCard: string): Promise<boolean> {
        try {
            const response = await this.database.listDocuments(
                process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!,
                process.env.EXPO_PUBLIC_APPWRITE_FARMER_COLLECTION_ID!,
                [
                    Query.equal("panCard", panCard)
                ]
            );
            return response.total > 0;
        } catch (error) {
            console.error("Error checking PAN card existence:", error);
            throw error;
        }
    }

}

export const farmerService = new FarmerService();