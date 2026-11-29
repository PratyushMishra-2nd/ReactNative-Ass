import { Stack } from 'expo-router';

// Root navigator: a Stack. The tab group sits at the bottom of the stack,
// and detail screens (like a category) are pushed on top of it.
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1F3A5F' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: '#F5F1E8' },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
    </Stack>
  );
}
