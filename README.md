# CampusStore 🎒

A mobile campus-essentials browsing app built with **Expo + React Native + TypeScript + Expo Router**.
Students can explore stationery, snacks, study gear, bottles, room essentials and campus merch from the campus store.
This is a browsing interface only: no checkout, cart, login or backend. All data is local mock arrays.

## Run it

```bash
npm install
npx expo start      # scan the QR code with Expo Go, or press a for an Android emulator
```

Checks:

```bash
npx tsc --noEmit
npx expo lint
```

## Screenshots

| Home (search + categories) | Category (2-column FlatList) |
| --- | --- |
| ![Home](docs/home.png) | ![Category](docs/category.png) |

_Screenshots live in `docs/` (`home.png`, `category.png`)._

## Navigation flow

```
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── native bottom tabs, header hidden
│   ├── Home     (index.tsx)    ── tap a CategoryCard ──► router.push('/category/[id]', { id })
│   └── Explore  (explore.tsx)  ── "Open /category/999" ──► router.push('/category/[id]', { id: '999' })
└── category/[id]  ── pushed on top of the tabs, Back returns to the tab you came from
      ├── valid id with products  → header + 2-column product grid
      ├── valid id, 0 products    → "Nothing on the shelf yet" (ListEmptyComponent)
      └── unknown id              → "Category not found"
```

## Folder tree

```
src/
  app/
    _layout.tsx          # root Stack
    (tabs)/
      _layout.tsx        # native tabs: Home + Explore
      index.tsx          # Home: header, controlled search, category grid
      explore.tsx        # store tips + invalid-route test button
    category/
      [id].tsx           # one dynamic screen for every category
  components/
    CategoryCard.tsx     # reusable category tile (image + name, onPress)
    ProductCard.tsx      # reusable product card (image, name, pack size, ₹ price, ADD)
  data/
    categories.ts        # Category type + 6 categories
    products.ts          # Product type + 14 products
```

## TypeScript models

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};

type Product = {
  id: string;
  categoryId: string; // links to Category.id
  name: string;
  price: number;      // number in data, "₹" added in the UI
  quantity: string;   // pack size, e.g. "Pack of 12"
  image: string;
};

// Typed callbacks used as component props
onPress: (category: Category) => void; // CategoryCard
onAdd: (product: Product) => void;     // ProductCard
```

## Test scenarios

| # | Steps | Expected |
| --- | --- | --- |
| 1 | Open the app | Home shows header (name, tagline, location), search box, "Shop by Category" and 6 category cards |
| 2 | Type `  pens ` in search | "Clear" appears; preview shows "Searching for: pens" (trimmed) |
| 3 | Type only spaces | "Clear" appears, no preview |
| 4 | Tap Clear | Input empties, Clear and preview disappear |
| 5 | Tap each category card | Opens `/category/<id>`; header title = category name; only that category's products |
| 6 | Look at product grid | 2 cards per row, name max 2 lines, pack size, `₹` price, ADD button |
| 7 | Tap ADD on any product | Alert "Cart coming soon" naming that exact product and price |
| 8 | Open **Campus Merch** | Valid category, 0 items: "Nothing on the shelf yet" message |
| 9 | Explore → "Open /category/999" | "Category not found" screen, no crash |
| 10 | Press Back from a category | Returns to the tab you came from; tabs still work |
| 11 | Turn off network | Category tiles show a letter, products show "No image"; layout stays intact |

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

### Assignment 5 — FlatList catalog + empty/invalid states + polish (`assignment-5`)
- The category screen's `ScrollView` + `map` was replaced by a `FlatList` with `data={categoryProducts}`,
  `renderItem={({ item }) => <ProductCard ... />}`, `keyExtractor={item => item.id}` and `numColumns={2}`.
- `columnWrapperStyle` spaces the two cards in each row; `ListHeaderComponent` shows the category title and item count.
- `ListEmptyComponent` explains that a valid category has no products. Added a real **Campus Merch** category
  with zero products to test it.
- An unknown ID returns a separate "Category not found" view before the list is rendered.
- ADD still only shows the product-specific alert. Home search, categories, tabs and Back all still work.
- README now documents the navigation flow, folder tree, models and test scenarios.
