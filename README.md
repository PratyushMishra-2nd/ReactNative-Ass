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

### Assignment 3 — Stack + Tabs + dynamic category route (`assignment-3`)
- `src/app/_layout.tsx` is now a root `Stack`; the native tabs moved to `src/app/(tabs)/_layout.tsx` (Home + Explore kept).
- One dynamic screen, `src/app/category/[id].tsx`, handles every category.
- Home uses `useRouter()` and `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- The category screen reads `id` with `useLocalSearchParams<{ id: string }>()` and looks it up with
  `categories.find(item => item.id === id)`; header title is `category?.name ?? 'Category'`.
- An unknown ID such as `/category/999` shows "Category not found" (no crash). Explore has a button that opens it for testing.
- Back returns to Home; tabs stay on tab screens, category detail opens on top in the Stack.

### Assignment 4 — Typed products + filtering + reusable ProductCard (`assignment-4`)
- `src/data/products.ts` exports the `Product` type and 14 campus products (2–3 in each of the 5 categories).
  Each `categoryId` matches a real `Category.id`; `price` is a number and the `₹` is added only in the UI.
- `src/components/ProductCard.tsx` takes `product: Product` and `onAdd: (product: Product) => void`;
  shows image (with a fallback box), name (max 2 lines), pack size, `₹` price and an **ADD** button.
- The category screen uses `products.filter(product => product.categoryId === id)` and renders the result with
  `ScrollView` + `map` using `key={product.id}`.
- **ADD** shows a product-specific "Cart coming soon" alert. There is no cart state on purpose.
- Unknown category IDs still show "Category not found".
