







------------------------------------------------------------------------------------------------------------------------------------







//pour démarrer un projet react native

npx @react-native-community/cli init test1

pour créer un projet en react native

https://reactnative.dev/docs/set-up-your-environment



# 1. React Navigation (core)
npm install @react-navigation/native

# 2. Navigation par Stack (comme `createNativeStackNavigator`)
npm install @react-navigation/native-stack

# 3. Gesture Handler (obligatoire pour React Navigation)
npm install react-native-gesture-handler

# 4. Requises par React Navigation (peer dependencies)
npm install react-native-screens react-native-safe-area-context

# 5 . Requises pour les icones
npm install react-native-vector-icons

⚠️ Étape supplémentaire pour Android
Si tu développes pour Android, tu dois lier les polices d'icônes. Vérifie dans android/app/build.gradle que tu as bien :
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"

# 6 . Requises pour manipuler les  svg comme des composants reacts avec des formes

npm install react-native-svg

# 7 . Requises pour manipuler les images en format svg

npm install react-native-svg react-native-svg-transformer

Crée ou corrige ton fichier metro.config.js
avec la configuration du metro (    const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

// ⚠️ On retire 'svg' de assetExts et on l’ajoute à sourceExts
defaultConfig.resolver.assetExts = defaultConfig.resolver.assetExts.filter(ext => ext !== 'svg');
defaultConfig.resolver.sourceExts = [...defaultConfig.resolver.sourceExts, 'svg'];

const config = {
  transformer: {
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
};

module.exports = mergeConfig(defaultConfig, config);


)
# 8 . Pour la navigation de la barre de navigation

npm install @react-navigation/native @react-navigation/bottom-tabs

# 9 . Pour importer un fichier ttf

Ce qu’il te reste à faire :
Place InterVariable.ttf dans ./assets/fonts/

Configure react-native.config.js (si tu n'es pas sur Expo)



Redémarre ton app (npx react-native run-android ou expo start)

Crée le fichier react-native.config.js à la racine de ton projet.

Ajoute ce contenu :

module.exports = {
  assets: ['./assets/fonts/'],
};

pour faire la liaison de cette configuration vous faites 

npx react-native-asset


------------------------------------------------------------------------------------------------------------------------------------------

This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.



Auteur : Mbabi A Nsi Jérémy co-founder & Head Development Applicatif Digital
