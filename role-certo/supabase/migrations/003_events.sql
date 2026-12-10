-- 1. Criação da tabela de eventos
CREATE TABLE public.events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_id UUID REFERENCES public.artists(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('Música', 'Festa', 'Cultura', 'Feira', 'Especial')),
  genre TEXT, -- Usado apenas se a categoria for 'Música' (Ex: Sertanejo, Gospel)
  venue_name TEXT NOT NULL,
  address TEXT,
  event_date TIMESTAMPTZ NOT NULL,
  price NUMERIC DEFAULT 0,
  poster_url TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'sold_out')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Habilitar RLS (Row Level Security)
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- 3. Políticas de Segurança
-- Qualquer pessoa (mesmo deslogada) pode LER os eventos ativos
CREATE POLICY "Eventos são públicos para leitura"
  ON public.events FOR SELECT
  USING (true);

-- Apenas o artista dono do evento pode INSERIR
CREATE POLICY "Artista pode criar seus próprios eventos"
  ON public.events FOR INSERT
  WITH CHECK (auth.uid() = artist_id);

-- Apenas o artista dono do evento pode ATUALIZAR (ex: cancelar)
CREATE POLICY "Artista pode atualizar seus próprios eventos"
  ON public.events FOR UPDATE
  USING (auth.uid() = artist_id);

-- Apenas o artista dono do evento pode DELETAR
CREATE POLICY "Artista pode deletar seus próprios eventos"
  ON public.events FOR DELETE
  USING (auth.uid() = artist_id);