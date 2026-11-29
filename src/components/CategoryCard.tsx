import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  // If the remote image fails (e.g. no network), show the first letter instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name} category`}>
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>{category.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          onError={() => setImageFailed(true)}
          accessibilityIgnoresInvertColors
        />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E6DFCF',
  },
  cardPressed: {
    opacity: 0.75,
  },
  image: {
    width: '100%',
    height: 110,
  },
  fallback: {
    backgroundColor: '#DCE6F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#1F3A5F',
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B2430',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
