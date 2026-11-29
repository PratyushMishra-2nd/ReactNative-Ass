import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { categories, Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Header: app identity + campus location row */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.locationPill}>
            <Text style={styles.locationLabel}>Delivering to</Text>
            <Text style={styles.locationText}>Hostel C · North Campus</Text>
          </View>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#7A8699"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {trimmedQuery}</Text>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionText}>
          Everything a student needs between lectures, labs and late-night study sessions —
          stationery, snacks, study gear, bottles and room essentials, all from the campus store.
        </Text>

        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>

        <View style={styles.noticeBox}>
          <Text style={styles.noticeTitle}>Open today: 8 AM – 10 PM</Text>
          <Text style={styles.noticeText}>Pick up at the Student Centre counter, ground floor.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F1E8',
  },
  header: {
    backgroundColor: '#1F3A5F',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagline: {
    fontSize: 14,
    color: '#F2C14E',
    marginTop: 2,
  },
  locationPill: {
    flexShrink: 1,
    alignItems: 'flex-end',
  },
  locationLabel: {
    fontSize: 11,
    color: '#C9D3E0',
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'right',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1B2430',
  },
  clearButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F3A5F',
  },
  searchPreview: {
    marginTop: 10,
    fontSize: 14,
    color: '#F2C14E',
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B2430',
  },
  sectionText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A5568',
    marginTop: 8,
  },
  noticeBox: {
    marginTop: 6,
    backgroundColor: '#FFF6DD',
    borderLeftWidth: 4,
    borderLeftColor: '#F2C14E',
    borderRadius: 8,
    padding: 14,
  },
  noticeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B2430',
  },
  noticeText: {
    fontSize: 14,
    color: '#4A5568',
    marginTop: 4,
  },
});
