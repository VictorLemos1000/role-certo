import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export function useFavorites() {
  const queryClient = useQueryClient();

  // Busca os favoritos do usuário
  const query = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from('favorites')
        .select('event_id, events(*)') // Traz os dados do evento junto
        .eq('user_id', user.id);

      if (error) throw new Error(error.message);
      return data;
    },
  });

  // Função para favoritar/desfavoritar
  const toggleFavorite = useMutation({
    mutationFn: async ({ eventId, isFavorite }: { eventId: string; isFavorite: boolean }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Faça login para favoritar');

      if (isFavorite) {
        // Remove dos favoritos
        await supabase.from('favorites').delete().match({ user_id: user.id, event_id: eventId });
      } else {
        // Adiciona aos favoritos
        await supabase.from('favorites').insert({ user_id: user.id, event_id: eventId });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });

  return { ...query, toggleFavorite };
}