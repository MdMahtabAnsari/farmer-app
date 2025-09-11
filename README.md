# Farmer App

Expo (SDK 53) app with Expo Router and Appwrite.

## Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)
- Android Studio (for Android builds/emulator)
- JDK 17 (for native Android builds with `expo run:android`)

## Setup

1. Install dependencies

    ```bash
    npm install
    # or
    yarn
    # or
    pnpm install
    ```

2. Create environment file (.env at project root)

    ```bash
    # EXPO_PUBLIC_ variables are automatically loaded by Expo
    # Fill these with your Appwrite credentials

    EXPO_PUBLIC_APPWRITE_ENDPOINT=https://<your-appwrite-endpoint>/v1
    EXPO_PUBLIC_APPWRITE_PROJECT_ID=<your-project-id>
    EXPO_PUBLIC_APPWRITE_BUCKET_ID=<your-bucket-id>
    EXPO_PUBLIC_APPWRITE_DATABASE_ID=<your-database-id>
    EXPO_PUBLIC_APPWRITE_FARMER_COLLECTION_ID=<your-farmer-collection-id>
    ```

Notes:

- Only EXPO_PUBLIC_ variables are available in the app at runtime.
- Restart the dev server after changing .env.

## Scripts

- Start Metro and open in Expo (QR/Emulator/Simulator)

    ```bash
    npm run start
    # or: npx expo start
    ```

- Android (runs native build, installs on emulator/device)

    ```bash
    npm run android
    ```

- iOS (on macOS with Xcode)

    ```bash
    npm run ios
    ```

- Web (React DOM)

    ```bash
    npm run web
    ```

- Lint

    ```bash
    npm run lint
    ```

- Reset to a fresh starter

    ```bash
    npm run reset-project
    ```
