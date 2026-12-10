import { useRegisterUser } from '@/features/auth/hooks/useRegisterUser';
import { useRegisterStore } from '@/features/auth/stores/registerStore';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const INTERESSES = ['Música', 'Festa', 'Cultura', 'Feira', 'Especial'];

export default function UserStep2() {
  const { userStep1, setUserPreferences } = useRegisterStore();
  const { register } = useRegisterUser();
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  function toggleInterest(item: string) {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  }

  async function handleFinish() {
    if (interests.length === 0) {
      Alert.alert('Atenção', 'Escolha pelo menos uma categoria.');
      return;
    }
    setLoading(true);
    try {
      await register({
        ...userStep1!,
        interests,
        max_distance_km: 10,
        notification_enabled: true,
      });
      setUserPreferences({ interests, max_distance_km: 10, notification_enabled: true });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Erro ao cadastrar', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>O que você curte?</Text>
      <Text style={styles.subtitle}>Escolha pelo menos uma categoria</Text>

      <View style={styles.chips}>
        {INTERESSES.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.chip, interests.includes(item) && styles.chipActive]}
            onPress={() => toggleInterest(item)}
          >
            <Text style={[styles.chipText, interests.includes(item) && styles.chipTextActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleFinish} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Finalizando...' : 'Finalizar cadastro'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f8fafc', flexGrow: 1 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0f172a', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#64748b', marginBottom: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  chip: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#e2e8f0' },
  chipActive: { backgroundColor: '#38bdf8' },
  chipText: { fontSize: 14, color: '#0f172a' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  button: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});