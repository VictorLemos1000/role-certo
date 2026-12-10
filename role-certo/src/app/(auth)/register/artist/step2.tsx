import { useRegisterStore } from '@/features/auth/stores/registerStore';
import { MUSIC_GENRES } from '@/features/auth/utils/musicGenres';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ArtistStep2() {
  const { setArtistProfile } = useRegisterStore();
  const [bio, setBio] = useState('');
  const [secondaryGenres, setSecondaryGenres] = useState<string[]>([]);

  function toggleGenre(genre: string) {
    setSecondaryGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  }

  function handleNext() {
    setArtistProfile({ bio, secondary_genres: secondaryGenres, avatar_url: null });
    router.push('/(auth)/register/artist/step3');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Bio (máx. 200 caracteres)</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        value={bio}
        onChangeText={setBio}
        placeholder="Conte um pouco sobre você..."
        multiline
        maxLength={200}
      />
      <Text style={styles.counter}>{bio.length}/200</Text>

      <Text style={styles.label}>Gêneros secundários (opcional)</Text>
      <View style={styles.chips}>
        {MUSIC_GENRES.map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.chip, secondaryGenres.includes(g) && styles.chipActive]}
            onPress={() => toggleGenre(g)}
          >
            <Text style={[styles.chipText, secondaryGenres.includes(g) && styles.chipTextActive]}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Continuar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f8fafc', flexGrow: 1 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#0f172a', marginBottom: 4, marginTop: 12 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#cbd5e1' },
  textarea: { minHeight: 100, textAlignVertical: 'top' },
  counter: { fontSize: 12, color: '#64748b', textAlign: 'right', marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8, marginBottom: 24 },
  chip: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#e2e8f0' },
  chipActive: { backgroundColor: '#38bdf8' },
  chipText: { fontSize: 14, color: '#0f172a' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  button: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});