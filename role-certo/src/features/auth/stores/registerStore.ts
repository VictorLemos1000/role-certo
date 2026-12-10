import { create } from 'zustand';

interface UserStep1Data {
  full_name: string;
  email: string;
  password: string;
  city: string;
  state: string;
}

interface UserPreferences {
  interests: string[];
  max_distance_km: number;
  notification_enabled: boolean;
}

interface ArtistStep1Data {
  stage_name: string;
  email: string;
  password: string;
  city: string;
  state: string;
  primary_genre: string;
}

interface ArtistProfile {
  bio: string;
  secondary_genres: string[];
  avatar_url: string | null;
}

interface ArtistLinks {
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  spotify_url: string;
  media_url: string;
}

interface RegisterStore {
  userStep1: UserStep1Data | null;
  userPreferences: UserPreferences | null;
  artistStep1: ArtistStep1Data | null;
  artistProfile: ArtistProfile | null;
  artistLinks: ArtistLinks | null;
  setUserStep1: (data: UserStep1Data) => void;
  setUserPreferences: (data: UserPreferences) => void;
  setArtistStep1: (data: ArtistStep1Data) => void;
  setArtistProfile: (data: ArtistProfile) => void;
  setArtistLinks: (data: ArtistLinks) => void;
  reset: () => void;
}

export const useRegisterStore = create<RegisterStore>((set) => ({
  userStep1: null,
  userPreferences: null,
  artistStep1: null,
  artistProfile: null,
  artistLinks: null,
  setUserStep1: (data) => set({ userStep1: data }),
  setUserPreferences: (data) => set({ userPreferences: data }),
  setArtistStep1: (data) => set({ artistStep1: data }),
  setArtistProfile: (data) => set({ artistProfile: data }),
  setArtistLinks: (data) => set({ artistLinks: data }),
  reset: () =>
    set({
      userStep1: null,
      userPreferences: null,
      artistStep1: null,
      artistProfile: null,
      artistLinks: null,
    }),
}));