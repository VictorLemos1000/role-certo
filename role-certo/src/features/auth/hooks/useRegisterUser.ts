import { supabase } from '@/lib/supabase';

interface RegisterUserInput {
  full_name: string;
  email: string;
  password: string;
  city: string;
  state: string;
  interests: string[];
  max_distance_km: number;
  notification_enabled: boolean;
}

export function useRegisterUser() {
  async function register(input: RegisterUserInput) {
    // 1. Cria o usuário no Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
    });

    if (authError) throw new Error(authError.message);
    if (!authData.user) throw new Error('Usuário não criado');

    // 2. Insere o perfil na tabela profiles
    const { error: profileError } = await supabase.from('profiles').insert({
      id: authData.user.id,
      role: 'user',
      full_name: input.full_name,
      city: input.city,
      state: input.state,
      interests: input.interests,
      max_distance_km: input.max_distance_km,
      notification_enabled: input.notification_enabled,
    });

    if (profileError) throw new Error(profileError.message);

    return authData.user;
  }

  return { register };
}