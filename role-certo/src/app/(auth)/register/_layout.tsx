import { Stack } from 'expo-router';

export default function RegisterLayout() {
  return (
    <Stack screenOptions={{ headerShown: true, title: 'Cadastro' }}>
      <Stack.Screen name="index" options={{ title: 'Escolha o tipo' }} />
      <Stack.Screen name="user/step1" options={{ title: 'Cadastro de usuário' }} />
      <Stack.Screen name="user/step2" options={{ title: 'Preferências' }} />
      <Stack.Screen name="artist/step1" options={{ title: 'Cadastro de artista' }} />
      <Stack.Screen name="artist/step2" options={{ title: 'Perfil artístico' }} />
      <Stack.Screen name="artist/step3" options={{ title: 'Links e mídia' }} />
    </Stack>
  );
}