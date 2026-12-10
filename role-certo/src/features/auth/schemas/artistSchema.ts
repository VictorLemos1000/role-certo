import { z } from 'zod';

export const registerArtistSchema = z.object({
  stage_name: z.string().min(2, 'Nome artístico obrigatório'),
  email: z.string().email('E-mail inválido'),
  password: z.string().min(8, 'Senha deve ter pelo menos 8 caracteres'),
  city: z.string().min(2, 'Cidade obrigatória'),
  state: z.string().length(2, 'Use a sigla do estado (ex: SP)'),
  primary_genre: z.string().min(1, 'Escolha um gênero principal'),
});