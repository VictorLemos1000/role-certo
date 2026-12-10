import { supabase } from '@/lib/supabase';

interface RegisterArtistInput {
  stage_name: string;
  email: string;
  password: string;
  city: string;
  state: string;
  primary_genre: string;
  bio: string;
  secondary_genres: string[];
  avatar_url: string | null;
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  spotify_url: string;
}

export function useRegisterArtist() {
  async function register(input: RegisterArtistInput) {
    // 1. Cria o usuário no Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
    });

    if (authError) throw new Error(authError.message);
    if (!authData.user) throw new Error('Usuário não criado');

    const userId = authData.user.id;

    // 2. Insere o perfil base na tabela profiles
    const { error: profileError } = await supabase.from('profiles').insert({
      id: userId,
      role: 'artist',
      full_name: input.stage_name,
      city: input.city,
      state: input.state,
    });

    if (profileError) throw new Error(profileError.message);

    // 3. Insere os dados artísticos na tabela artists
    const { error: artistError } = await supabase.from('artists').insert({
      id: userId,
      stage_name: input.stage_name,
      bio: input.bio,
      avatar_url: input.avatar_url,
      city: input.city,
      state: input.state,
      primary_genre: input.primary_genre,
      secondary_genres: input.secondary_genres,
      instagram_url: input.instagram_url || null,
      tiktok_url: input.tiktok_url || null,
      youtube_url: input.youtube_url || null,
      spotify_url: input.spotify_url || null,
    });

    if (artistError) throw new Error(artistError.message);

    return authData.user;
  }

  return { register };
}