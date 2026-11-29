import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryScreen() {
  // Read the [id] part of the URL, e.g. /category/snacks -> id = "snacks"
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  // Only the products linked to this category through categoryId.
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} (₹${product.price}) will be addable once the cart is ready.`);
  };

  // Case 1: the ID does not match any category -> "not found" view.
  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.centered}>
          <Text style={styles.notFoundIcon}>?</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.messageText}>
            We could not find a category with ID &quot;{id ?? 'unknown'}&quot;. Go back and pick one from Home.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Case 2: valid category -> two-column product grid (may be empty).
  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.countText}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} available
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Nothing on the shelf yet</Text>
            <Text style={styles.messageText}>
              {category.name} is a real category, but it has no products right now. Check back after the next
              restock!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  row: {
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F3A5F',
  },
  countText: {
    fontSize: 14,
    color: '#7A8699',
    marginTop: 4,
  },
  emptyBox: {
    backgroundColor: '#FFF6DD',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F2C14E',
    padding: 20,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B2430',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  notFoundIcon: {
    fontSize: 48,
    fontWeight: '800',
    color: '#B23A48',
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#B23A48',
    marginTop: 4,
  },
  messageText: {
    fontSize: 15,
    color: '#4A5568',
    textAlign: 'center',
    marginTop: 8,
  },
});
