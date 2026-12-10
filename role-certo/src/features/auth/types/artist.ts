export interface ArtistProfile {
  id: string;
  stage_name: string;
  bio: string | null;
  avatar_url: string | null;
  city: string;
  state: string;
  primary_genre: string;
  secondary_genres: string[];
  instagram_url: string | null;
  tiktok_url: string | null;
  youtube_url: string | null;
  spotify_url: string | null;
  media_url: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}