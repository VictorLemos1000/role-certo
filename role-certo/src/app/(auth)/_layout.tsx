import { useAuth } from '@/features/auth/hooks/useAuth';
import { Redirect, Stack } from 'expo-router';

export default function AuthLayout() {
  const { session, loading } = useAuth();

  // Enquanto verifica a sessão, não renderiza nada (evita piscar a tela)
  if (loading) return null;

  // Se já estiver logado, manda para as abas
  if (session) return <Redirect href="/(tabs)" />;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );
}