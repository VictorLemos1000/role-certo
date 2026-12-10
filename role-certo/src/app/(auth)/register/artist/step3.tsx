import { useRegisterArtist } from '@/features/auth/hooks/useRegisterArtist';
import { useRegisterStore } from '@/features/auth/stores/registerStore';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function ArtistStep3() {
  const { artistStep1, artistProfile, setArtistLinks, reset } = useRegisterStore();
  const { register } = useRegisterArtist();
  const [instagram, setInstagram] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [youtube, setYoutube] = useState('');
  const [spotify, setSpotify] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleFinish() {
    setLoading(true);
    try {
      await register({
        ...artistStep1!,
        ...artistProfile!,
        instagram_url: instagram,
        tiktok_url: tiktok,
        youtube_url: youtube,
        spotify_url: spotify,
      });
      setArtistLinks({ instagram_url: instagram, tiktok_url: tiktok, youtube_url: youtube, spotify_url: spotify, media_url: '' });
      reset();
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Erro ao cadastrar', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Links e mídia (opcional)</Text>
      <Text style={styles.subtitle}>Ajude o público a te encontrar</Text>

      <Text style={styles.label}>Instagram</Text>
      <TextInput style={styles.input} value={instagram} onChangeText={setInstagram} placeholder="https://instagram.com/seu-perfil" autoCapitalize="none" />

      <Text style={styles.label}>TikTok</Text>
      <TextInput style={styles.input} value={tiktok} onChangeText={setTiktok} placeholder="https://tiktok.com/@seu-perfil" autoCapitalize="none" />

      <Text style={styles.label}>YouTube</Text>
      <TextInput style={styles.input} value={youtube} onChangeText={setYoutube} placeholder="https://youtube.com/@seu-canal" autoCapitalize="none" />

      <Text style={styles.label}>Spotify</Text>
      <TextInput style={styles.input} value={spotify} onChangeText={setSpotify} placeholder="https://open.spotify.com/artist/..." autoCapitalize="none" />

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
  label: { fontSize: 14, fontWeight: 'bold', color: '#0f172a', marginBottom: 4, marginTop: 12 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#cbd5e1' },
  button: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});