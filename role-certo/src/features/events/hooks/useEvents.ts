import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Event } from '../types/event';

export function useEvents() {
  return useQuery({
    queryKey: ['events'],
    queryFn: async () => {
      // Busca os eventos ativos ordenados pela data (do mais próximo para o mais distante)
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('status', 'active')
        .order('event_date', { ascending: true });

      if (error) throw new Error(error.message);
      return data as Event[];
    },
  });
}