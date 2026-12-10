import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Event } from '../types/event';
import { router } from 'expo-router';

export function useEvent(id: string) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['event', id],
    queryFn: async () => {
      const { data, error } = await supabase.from('events').select('*').eq('id', id).single();
      if (error) throw new Error(error.message);
      return data as Event;
    },
    enabled: !!id,
  });

  const cancelEvent = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('events')
        .update({ status: 'cancelled' })
        .eq('id', id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['event', id] });
      alert('Evento cancelado com sucesso!');
      router.replace('/(tabs)');
    },
  });

  return { ...query, cancelEvent };
}