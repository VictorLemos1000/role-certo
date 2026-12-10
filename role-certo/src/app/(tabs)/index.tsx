import { useAuth } from '@/features/auth/hooks/useAuth';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FeedScreen() {
  const { signOut } = useAuth();

  async function handleLogout() {
    await signOut();
    router.replace('/(auth)/login');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎯 Rolê Certo</Text>
      <Text style={styles.subtitle}>Bem-vindo ao feed de eventos!</Text>
      <Text style={styles.info}>
        Em breve, aqui você verá os eventos próximos de você.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f8fafc' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#0f172a', marginBottom: 8 },
  subtitle: { fontSize: 18, color: '#0f172a', marginBottom: 12 },
  info: { fontSize: 14, color: '#64748b', textAlign: 'center', marginBottom: 32 },
  button: { backgroundColor: '#ef4444', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 32 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});