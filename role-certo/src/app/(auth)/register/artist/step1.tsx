import { useRegisterStore } from '@/features/auth/stores/registerStore';
import { MUSIC_GENRES } from '@/features/auth/utils/musicGenres';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ArtistStep1() {
  const { setArtistStep1 } = useRegisterStore();
  const [stageName, setStageName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [genre, setGenre] = useState('');

  function handleNext() {
    if (!stageName || !email || !password || !city || !state || !genre) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Atenção', 'A senha deve ter pelo menos 8 caracteres.');
      return;
    }
    setArtistStep1({ stage_name: stageName, email, password, city, state, primary_genre: genre });
    router.push('/(auth)/register/artist/step2');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Nome artístico</Text>
      <TextInput style={styles.input} value={stageName} onChangeText={setStageName} placeholder="Ex: Banda Eclipse" />

      <Text style={styles.label}>E-mail</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="seu@email.com" autoCapitalize="none" keyboardType="email-address" />

      <Text style={styles.label}>Senha (mín. 8 caracteres)</Text>
      <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="********" secureTextEntry />

      <Text style={styles.label}>Cidade</Text>
      <TextInput style={styles.input} value={city} onChangeText={setCity} placeholder="Ex: São Paulo" />

      <Text style={styles.label}>Estado (UF)</Text>
      <TextInput style={styles.input} value={state} onChangeText={setState} placeholder="Ex: SP" autoCapitalize="characters" maxLength={2} />

      <Text style={styles.label}>Gênero principal</Text>
      <View style={styles.chips}>
        {MUSIC_GENRES.map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.chip, genre === g && styles.chipActive]}
            onPress={() => setGenre(g)}
          >
            <Text style={[styles.chipText, genre === g && styles.chipTextActive]}>{g}</Text>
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
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8, marginBottom: 24 },
  chip: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#e2e8f0' },
  chipActive: { backgroundColor: '#38bdf8' },
  chipText: { fontSize: 14, color: '#0f172a' },
  chipTextActive: { color: '#fff', fontWeight: 'bold' },
  button: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});