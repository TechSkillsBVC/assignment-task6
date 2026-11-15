import { ExpoConfig, ConfigContext } from 'expo/config';

/**
 * Expo app configuration (replaces a static app.json).
 *
 * Written as a function so it can read environment variables when the app is
 * started or built:
 * - `IMGBB_API_KEY` and `API_URL` are copied into `extra`, where the app reads
 *   them at runtime with `getEnvironentVariable`.
 * - `GOOGLE_MAPS_API_KEY` is written into the Android build so the map loads.
 * - `APP_VERSION` and `ANDROID_VERSION_CODE` are set by the release workflow
 *   from the GitHub release tag and run number.
 *
 * @param config - The base config Expo passes in (from app.json, if one exists).
 * @returns The full Expo config: app name, icons, splash screen, native
 *          plugins and their permission messages, and the `extra` values.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
    ...config,
    name: 'volunteam',
    slug: 'volunteam',
    version: process.env.APP_VERSION || '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    updates: {
        fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ['**/*'],
    ios: {
        supportsTablet: true,
    },
    android: {
        package: 'com.bootwhistle.volunteam',
        versionCode: Number(process.env.ANDROID_VERSION_CODE) || 1,
        config: {
            googleMaps: {
                // Without any key the Google Maps SDK crashes the map screen;
                // a placeholder key only leaves the map blank.
                apiKey: process.env.GOOGLE_MAPS_API_KEY || 'GOOGLE_MAPS_API_KEY_NOT_SET',
            },
        },
    },
    web: {
        favicon: './assets/favicon.png',
    },
    plugins: [
        // The fake API is plain http on the local network; Android release
        // builds block that unless cleartext traffic is allowed.
        ['expo-build-properties', { android: { usesCleartextTraffic: true } }],
        '@react-native-community/datetimepicker',
        'expo-font',
        'expo-status-bar',
        [
            'expo-splash-screen',
            {
                image: './assets/splash.png',
                resizeMode: 'cover',
                backgroundColor: '#031A62',
            },
        ],
        [
            'expo-image-picker',
            {
                photosPermission: 'The app accesses your photos to let you add them to events.',
                cameraPermission: 'The app accesses your camera to let you add pictures to events.',
            },
        ],
    ],
    extra: {
        eas: {
            projectId: '954f3b8e-1155-4f8f-8601-a2b3126da39e',
        },
        IMGBB_API_KEY: process.env.IMGBB_API_KEY,
        API_URL: process.env.API_URL,
    },
});
