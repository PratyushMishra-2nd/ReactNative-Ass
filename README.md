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

### Assignment 2 — Controlled search + reusable category grid (`assignment-2`)
- Search is now controlled: `searchQuery` + `setSearchQuery` via `useState`, bound with `value` / `onChangeText`.
- A **Clear** button appears only while the input is non-empty.
- When `searchQuery.trim()` is non-empty, a "Searching for: …" preview is shown (no filtering yet).
- `src/data/categories.ts` exports the `Category` type and 5 campus categories.
- `src/components/CategoryCard.tsx` takes `category: Category` and `onPress: (category: Category) => void`;
  shows the image (falls back to the first letter if the image cannot load) and the name in an accessible `Pressable`.
- Home renders `categories.map(...)` with `key={category.id}` in a 2-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name.
