import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { router } from 'expo-router';

interface CreateEventData {
  title: string;
  category: string;
  venue_name: string;
  event_date: string;
  price: number;
  description?: string;
  poster_url?: string; // <-- Adicionado aqui
}

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateEventData) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Usuário não autenticado');

      const { error } = await supabase.from('events').insert({
        artist_id: user.id,
        ...data,
      });

      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      router.replace('/(tabs)' as any); // Correção do erro de tipagem do router
    },
  });
}