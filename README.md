# React Native Test App

A simple React Native counter application with TypeScript support.

## Features

- 🎨 Dark mode support
- 📱 Cross-platform (iOS & Android)
- 🔢 Simple counter functionality with increment, decrement, and reset
- ⚡ TypeScript enabled
- 🎯 Modern React hooks
- 💅 Beautiful and responsive design

## Prerequisites

Before running this app, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or newer)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- For iOS development:
  - macOS
  - [Xcode](https://developer.apple.com/xcode/)
  - [CocoaPods](https://cocoapods.org/)
- For Android development:
  - [Android Studio](https://developer.android.com/studio)
  - Android SDK
  - Java Development Kit (JDK)

## Getting Started

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. For iOS (macOS only)

Install iOS dependencies:

```bash
cd ios
pod install
cd ..
```

### 3. Run the Application

#### iOS
```bash
npm run ios
# or
yarn ios
```

#### Android
```bash
npm run android
# or
yarn android
```

Make sure you have:
- An iOS simulator running (for iOS)
- An Android emulator running or a physical device connected (for Android)

### 4. Start Metro Bundler (Optional)

If you want to start the Metro bundler separately:

```bash
npm start
# or
yarn start
```

## Available Scripts

- `npm start` - Start the Metro bundler
- `npm run ios` - Run the app on iOS simulator
- `npm run android` - Run the app on Android emulator/device
- `npm test` - Run tests
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
react-native-test/
├── App.tsx              # Main application component
├── index.js             # Entry point
├── app.json             # App configuration
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── babel.config.js      # Babel configuration
├── metro.config.js      # Metro bundler configuration
├── .eslintrc.js         # ESLint configuration
├── .prettierrc.js       # Prettier configuration
└── README.md            # This file
```

## How to Use

The app displays a simple counter with three buttons:

1. **Increment +** - Increases the counter by 1
2. **Decrement -** - Decreases the counter by 1
3. **Reset** - Resets the counter to 0

The app automatically adapts to your device's dark mode settings.

## Troubleshooting

### Metro Bundler Issues
If you encounter issues with the Metro bundler, try:
```bash
npm start -- --reset-cache
```

### iOS Build Issues
```bash
cd ios
pod deintegrate
pod install
cd ..
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
```

## Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## License

This project is open source and available under the [MIT License](LICENSE).

