-- 1. Criação da tabela de favoritos
CREATE TABLE public.favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, event_id) -- Impede que o usuário favorite o mesmo evento duas vezes
);

-- 2. Habilitar RLS (Segurança)
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- 3. Políticas de Segurança
-- O usuário só pode ver os seus próprios favoritos
CREATE POLICY "Usuário vê seus próprios favoritos"
  ON public.favorites FOR SELECT
  USING (auth.uid() = user_id);

-- O usuário só pode adicionar favoritos para si mesmo
CREATE POLICY "Usuário adiciona favoritos"
  ON public.favorites FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- O usuário só pode remover seus próprios favoritos
CREATE POLICY "Usuário remove favoritos"
  ON public.favorites FOR DELETE
  USING (auth.uid() = user_id);