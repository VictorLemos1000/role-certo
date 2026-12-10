CREATE TABLE public.artists (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  stage_name TEXT NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  primary_genre TEXT NOT NULL,
  secondary_genres TEXT[] DEFAULT '{}',
  instagram_url TEXT,
  tiktok_url TEXT,
  youtube_url TEXT,
  spotify_url TEXT,
  media_url TEXT,
  push_token TEXT,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Artista vê próprio perfil" ON public.artists FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Artista edita próprio perfil" ON public.artists FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Artista insere próprio perfil" ON public.artists FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Perfis de artistas são públicos" ON public.artists FOR SELECT USING (true);