import { useAuth } from '@/features/auth/hooks/useAuth';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Atenção', 'Preencha e-mail e senha.');
      return;
    }
    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Erro ao entrar', error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎯 Rolê Certo</Text>
      <Text style={styles.subtitle}>Eventos e cultura perto de você</Text>

      <TextInput
        style={styles.input}
        placeholder="📧 E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="🔒 Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Entrando...' : 'ENTRAR'}</Text>
      </TouchableOpacity>

      {/* Botão de Esqueci minha senha */}
      <TouchableOpacity 
        style={styles.forgotButton} 
        onPress={() => router.push('/(auth)/forgot-password')}
      >
        <Text style={styles.forgotText}>Esqueci minha senha</Text>
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <Text style={styles.dividerText}>───────── ou ─────────</Text>
      </View>

      {/* Botão de Criar Conta */}
      <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/(auth)/register')}>
        <Text style={styles.secondaryButtonText}>Criar conta</Text>
      </TouchableOpacity>
      
      {/* Link para Artistas */}
      <TouchableOpacity onPress={() => router.push('/(auth)/register/artist/step1')}>
        <Text style={styles.artistLink}>Sou artista →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f8fafc' },
  logo: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', color: '#0f172a' },
  subtitle: { fontSize: 14, textAlign: 'center', color: '#64748b', marginBottom: 32 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#cbd5e1' },
  button: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  
  forgotButton: { marginTop: 12, alignItems: 'center', marginBottom: 16 },
  forgotText: { color: '#64748b', fontSize: 14, textDecorationLine: 'underline' },
  
  dividerContainer: { alignItems: 'center', marginBottom: 16 },
  dividerText: { color: '#94a3b8', fontSize: 12 },
  
  secondaryButton: { backgroundColor: '#e2e8f0', borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 16 },
  secondaryButtonText: { color: '#0f172a', fontWeight: 'bold', fontSize: 16 },
  
  artistLink: { color: '#38bdf8', fontSize: 14, textAlign: 'center', fontWeight: 'bold' },
});