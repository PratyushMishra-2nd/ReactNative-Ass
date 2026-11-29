import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const tips = [
  'Stationery restocks every Monday morning.',
  'Snacks are half price after 9 PM during exam week.',
  'Lost your bottle? Check the Student Centre counter first.',
];

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>Campus store tips and timings</Text>

        {tips.map((tip) => (
          <View key={tip} style={styles.tipCard}>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Test the category route</Text>
        <Pressable
          style={styles.testButton}
          onPress={() => router.push({ pathname: '/category/[id]', params: { id: '999' } })}
          accessibilityRole="button"
          accessibilityLabel="Open an invalid category">
          <Text style={styles.testButtonText}>Open /category/999 (invalid ID)</Text>
        </Pressable>
      </ScrollView>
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
  subtitle: {
    fontSize: 15,
    color: '#4A5568',
    marginTop: 4,
    marginBottom: 16,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  tipText: {
    fontSize: 15,
    color: '#1B2430',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B2430',
    marginTop: 16,
    marginBottom: 10,
  },
  testButton: {
    borderWidth: 1,
    borderColor: '#1F3A5F',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  testButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F3A5F',
  },
});
