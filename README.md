# OneRide

Compare ride-hailing prices in Singapore (Grab, Gojek, TADA, CDG Zig) on one screen.

Built with [Expo](https://docs.expo.dev/) (SDK 58), Expo Router and NativeWind.
Designs live in Figma: https://www.figma.com/design/dpV5vvhCN1hrBXncL924ZE

## Getting started

Requirements: Node.js (LTS) and the Expo Go app on your phone, or an Android emulator / iOS simulator.

```bash
npm install        # install dependencies
npx expo start     # start the dev server, then scan the QR code with Expo Go
```

`react-native-maps` and `@gorhom/bottom-sheet` work in Expo Go. If you later add a library with
custom native code, you'll need a development build (`npx expo run:android` / `npx expo run:ios`).

## Useful commands

```bash
npx expo install <package>   # add a package (picks versions that match the Expo SDK)
npx expo lint                # lint
npx tsc --noEmit             # type check
npx expo-doctor              # check dependency and config problems
npx expo install --fix       # fix package versions that don't match the SDK
```

## Project structure

```
src/
  app/              Screens. Every file is a route; _layout.tsx sets up fonts, theme and providers.
  theme/
    tokens.json     Design tokens (colours, spacing, radius, type) copied from Figma. Source of truth.
    tokens.ts       Typed access to the tokens in code.
    theme-provider.tsx  Applies the colour tokens (light mode only); exposes them as CSS variables for NativeWind.
  global.css        Tailwind entry file.
tailwind.config.js  Maps tokens to Tailwind classes (e.g. bg-surface, text-fg-secondary, p-lg, rounded-md).
```

## Styling

Use NativeWind (Tailwind) class names that come from the design tokens, for example:

```tsx
<View className="rounded-md bg-surface p-lg">
  <Text className="font-sans-semibold text-body-lg text-fg">Standard</Text>
</View>
```

The app is light mode only (no dark mode for now). If you change a colour or size in
Figma, update `src/theme/tokens.json` to match.

## Notes

- NativeWind 4.2.7 officially lists Expo SDK 57. It bundles and type-checks on SDK 58 here, but keep
  an eye out for styling issues.
- The `ios/` and `android/` folders are generated. Don't edit them; configure native settings in `app.json`.
