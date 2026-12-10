import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function RegisterChoiceScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Como você quer usar o Rolê Certo?</Text>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/(auth)/register/user/step1')}>
        <Text style={styles.cardEmoji}>👤</Text>
        <Text style={styles.cardTitle}>Sou usuário</Text>
        <Text style={styles.cardDesc}>Quero descobrir eventos perto de mim</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/(auth)/register/artist/step1')}>
        <Text style={styles.cardEmoji}>🎤</Text>
        <Text style={styles.cardTitle}>Sou artista</Text>
        <Text style={styles.cardDesc}>Quero divulgar minha agenda e meu trabalho</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0f172a', marginBottom: 24, textAlign: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 16, alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0' },
  cardEmoji: { fontSize: 40, marginBottom: 8 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
  cardDesc: { fontSize: 14, color: '#64748b', textAlign: 'center', marginTop: 4 },
});