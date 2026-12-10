export interface Event {
  id: string;
  artist_id: string;
  title: string;
  description: string | null;
  category: 'Música' | 'Festa' | 'Cultura' | 'Feira' | 'Especial';
  genre: string | null;
  venue_name: string;
  address: string | null;
  event_date: string;
  price: number;
  poster_url: string | null;
  status: 'active' | 'cancelled' | 'sold_out';
  created_at: string;
}