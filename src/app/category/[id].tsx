import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  // Read the [id] part of the URL, e.g. /category/snacks -> id = "snacks"
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.idText}>Category ID: {category.id}</Text>
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderText}>Products coming next — stay tuned!</Text>
          </View>
        </View>
      ) : (
        <View style={styles.centered}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            We could not find a category with ID &quot;{id ?? 'unknown'}&quot;. Go back and pick one from Home.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F3A5F',
  },
  idText: {
    fontSize: 14,
    color: '#7A8699',
    marginTop: 4,
  },
  placeholderBox: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E6DFCF',
  },
  placeholderText: {
    fontSize: 15,
    color: '#4A5568',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#B23A48',
  },
  notFoundText: {
    fontSize: 15,
    color: '#4A5568',
    textAlign: 'center',
    marginTop: 8,
  },
});
