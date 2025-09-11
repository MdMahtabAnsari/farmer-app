import { Client, Account,Storage,Databases } from 'react-native-appwrite';

export const client = new Client();

client
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!) // Your API Endpoint
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!); // Replace with your project ID

export const account = new Account(client);
export const storage = new Storage(client);
export const database = new Databases(client);
export { ID } from 'react-native-appwrite';