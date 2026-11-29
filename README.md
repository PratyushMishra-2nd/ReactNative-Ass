# CampusStore 🎒

A mobile campus-essentials browsing app built with **Expo + React Native + TypeScript + Expo Router**.
Students can explore stationery, snacks, study gear, bottles and room essentials from the campus store.
This is a browsing interface only — no checkout, cart, login or backend.

## Run it

```bash
npm install
npx expo start      # scan the QR code with Expo Go, or press a / i for an emulator
```

Checks:

```bash
npx tsc --noEmit
npx expo lint
```

## Milestone log

### Assignment 1 — Static home shell (`assignment-1`)
- Cleaned the create-expo-app template down to plain React Native core components.
- Home screen: header with app name, tagline and campus location in a `flexDirection: 'row'` layout.
- Search `TextInput` (uncontrolled for now) with an informative placeholder.
- `ScrollView` with a "Shop by Category" title, intro text and a store-timings notice.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; every string inside `<Text>`.
