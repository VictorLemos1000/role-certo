import { useRegisterStore } from '@/features/auth/stores/registerStore';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function UserStep1() {
  const { setUserStep1 } = useRegisterStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  function handleNext() {
    if (!fullName || !email || !password || !city || !state) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Atenção', 'A senha deve ter pelo menos 8 caracteres.');
      return;
    }
    setUserStep1({ full_name: fullName, email, password, city, state });
    router.push('/(auth)/register/user/step2');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Nome completo</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Seu nome" />

      <Text style={styles.label}>E-mail</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="seu@email.com" autoCapitalize="none" keyboardType="email-address" />

      <Text style={styles.label}>Senha (mín. 8 caracteres)</Text>
      <TextInput style={styles.input} value={password} onChangeText={setPassword} placeholder="********" secureTextEntry />

      <Text style={styles.label}>Cidade</Text>
      <TextInput style={styles.input} value={city} onChangeText={setCity} placeholder="Ex: São Paulo" />

      <Text style={styles.label}>Estado (UF)</Text>
      <TextInput style={styles.input} value={state} onChangeText={setState} placeholder="Ex: SP" autoCapitalize="characters" maxLength={2} />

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
  button: { backgroundColor: '#38bdf8', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});