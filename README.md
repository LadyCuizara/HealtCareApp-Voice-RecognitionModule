# CareConnect

**CareConnect - Elderly Care** is a cross-platform mobile app for **iOS** and **Android**, built with React Native. It helps healthcare staff manage elderly patients, view their status, and record clinical notes and reports.

## Platforms

| Platform | Minimum requirements |
|----------|---------------------|
| **iOS** | iOS 13+, Xcode, CocoaPods |
| **Android** | API 21+ (Android 5.0), Android Studio, JDK 11+ |

The app shares a single TypeScript codebase and runs natively on both platforms.

## Features

- **Login** — Email/password authentication with validation (demo credentials for development)
- **Patient dashboard** — Browse patients with status indicators (stable, attention, critical)
- **Patient detail** — View patient info, condition, room, and note history
- **Notes & reports** — Create and save clinical notes or reports per patient

## Tech stack

- React Native 0.73
- React 18
- TypeScript
- Metro bundler
- Jest + ESLint + Prettier

## Prerequisites

- **Node.js** 18+
- **npm** or **Yarn**
- **React Native CLI**: `npm install -g @react-native-community/cli`

### iOS development (macOS only)

- [Xcode](https://developer.apple.com/xcode/) (latest recommended)
- [CocoaPods](https://cocoapods.org/): `sudo gem install cocoapods`
- iOS Simulator or a physical iPhone/iPad

### Android development

- [Android Studio](https://developer.android.com/studio) with Android SDK
- JDK 11 or higher
- Android emulator (AVD) or a physical device with USB debugging enabled

## Getting started

### 1. Install dependencies

```bash
cd ReactNativeApp
npm install
```

### 2. Platform setup

#### iOS

```bash
cd ios && pod install && cd ..
```

#### Android

No extra install step is required after `npm install`. Open Android Studio once to download SDK components if needed, and create an AVD from **Device Manager**.

### 3. Start Metro

```bash
npm start
```

Keep this terminal open while developing.

### 4. Run on a device or simulator

Open a second terminal:

#### iOS

```bash
# Default simulator
npm run ios

# Specific simulator
npx react-native run-ios --simulator="iPhone 15"

# Physical device (requires signing in Xcode)
npx react-native run-ios --device
```

#### Android

```bash
# Emulator or connected device
npm run android

# Specific device (when multiple are connected)
npx react-native run-android --deviceId=<device-id>
```

List connected Android devices:

```bash
adb devices
```

## Project structure

```
ReactNativeApp/
├── App.tsx                  # Root component and screen routing
├── src/
│   ├── screens/             # Mobile screens (iOS & Android)
│   │   ├── LoginScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── PatientDetailScreen.tsx
│   │   └── CreateNoteScreen.tsx
│   └── components/
├── ios/                     # Native iOS project (Xcode)
├── android/                 # Native Android project (Gradle)
├── app.json                 # App name and display name
└── package.json
```

## Available scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Metro bundler |
| `npm run ios` | Build and run on iOS |
| `npm run android` | Build and run on Android |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest tests |

## Development tips

- **Fast Refresh** is enabled by default — save a file to see changes instantly.
- **Developer menu**: shake the device, or press `Cmd + D` (iOS Simulator) / `Cmd + M` (Android Emulator).
- **Reload**: `Cmd + R` in the iOS Simulator; double-tap `R` on Android Emulator.
- Keyboard handling is configured per platform (`padding` on iOS, `height` on Android).

## Troubleshooting

### iOS

```bash
# Clear Metro cache
npx react-native start --reset-cache

# Clean Xcode build
cd ios && xcodebuild clean && cd ..

# Reinstall pods
cd ios && pod deintegrate && pod install && cd ..
```

### Android

```bash
# Clear Metro cache
npx react-native start --reset-cache

# Clean Gradle build
cd android && ./gradlew clean && cd ..
```

### Full reset (both platforms)

```bash
npx react-native clean
rm -rf node_modules && npm install
cd ios && pod deintegrate && pod install && cd ..
cd android && ./gradlew clean && cd ..
```

## Learn more

- [React Native — Environment setup](https://reactnative.dev/docs/environment-setup)
- [Run on iOS](https://reactnative.dev/docs/running-on-device)
- [Run on Android](https://reactnative.dev/docs/running-on-device)
