import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Event } from '../types/event';

interface EventFilters {
  category?: string;
  maxPrice?: number;
}

export function useEvents(filters?: EventFilters) {
  return useQuery({
    queryKey: ['events', filters], // O cache muda se o filtro mudar
    queryFn: async () => {
      let query = supabase
        .from('events')
        .select('*')
        .eq('status', 'active')
        .order('event_date', { ascending: true });

      // Aplica os filtros se eles existirem
      if (filters?.category) {
        query = query.eq('category', filters.category);
      }
      if (filters?.maxPrice !== undefined) {
        query = query.lte('price', filters.maxPrice);
      }

      const { data, error } = await query;
      if (error) throw new Error(error.message);
      return data as Event[];
    },
  });
}