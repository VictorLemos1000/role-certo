import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useProfile } from '@/features/profile/hooks/useProfile';

export default function ProfileScreen() {
  const { signOut } = useAuth();
  const { data: profile, isLoading, isError } = useProfile();

  async function handleLogout() {
    await signOut();
    router.replace('/(auth)/login');
  }

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  if (isError || !profile) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Erro ao carregar o perfil.</Text>
        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Sair</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {profile.role === 'artist' ? '🎤' : '👤'}
          </Text>
        </View>
        <Text style={styles.name}>{profile.full_name}</Text>
        <Text style={styles.role}>
          {profile.role === 'artist' ? 'Artista' : 'Turista / Morador'}
        </Text>
        <Text style={styles.location}>📍 {profile.city} - {profile.state}</Text>
      </View>

      {profile.role === 'user' && (
        <View style={styles.section}>
          {profile.interests && profile.interests.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Seus interesses</Text>
              <View style={styles.chips}>
                {profile.interests.map((interest, index) => (
                  <View key={index} style={styles.chip}>
                    <Text style={styles.chipText}>{interest}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          <TouchableOpacity 
            style={styles.favoritesButton} 
            onPress={() => router.push('/favorites')}
          >
            <Text style={styles.favoritesButtonText}>❤️ Ver Meus Favoritos</Text>
          </TouchableOpacity>
        </View>
      )}

      {profile.role === 'artist' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Painel do Artista</Text>
          <Text style={styles.infoText}>
            Você já pode publicar seus eventos na aba "Publicar" (➕) e eles aparecerão no feed de todos os usuários!
          </Text>
        </View>
      )}

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sair da conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#f8fafc', padding: 24, paddingTop: 60 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  errorText: { color: '#ef4444', fontSize: 16, marginBottom: 16 },
  header: { alignItems: 'center', marginBottom: 32, borderBottomWidth: 1, borderColor: '#e2e8f0', paddingBottom: 24 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#e0e7ff', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 40 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  role: { fontSize: 14, color: '#38bdf8', fontWeight: 'bold', marginTop: 4, textTransform: 'uppercase' },
  location: { fontSize: 14, color: '#64748b', marginTop: 8 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f172a', marginBottom: 12 },
  infoText: { fontSize: 14, color: '#475569', lineHeight: 22 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: { backgroundColor: '#e2e8f0', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16 },
  chipText: { fontSize: 14, color: '#0f172a' },
  favoritesButton: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8 },
  favoritesButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  button: { backgroundColor: '#ef4444', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 32 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  logoutButton: { backgroundColor: '#fee2e2', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 'auto', marginBottom: 24 },
  logoutText: { color: '#ef4444', fontWeight: 'bold', fontSize: 16 },
});