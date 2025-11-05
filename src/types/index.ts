// Core data types for the music application

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  albumArt: string;
  audioUrl: string;
  genre?: string;
  year?: number;
  explicit?: boolean;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  year: number;
  coverArt: string;
  tracks: Track[];
  genre?: string;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  followers?: number;
  genres?: string[];
  albums: Album[];
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverArt?: string;
  tracks: Track[];
  owner: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatar?: string;
  playlists: Playlist[];
  favoriteTracks: Track[];
  favoriteArtists: Artist[];
}

// Player state types
export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  queue: Track[];
  currentIndex: number;
  repeatMode: 'none' | 'one' | 'all';
  shuffleMode: boolean;
}

// UI state types
export interface UIState {
  sidebarCollapsed: boolean;
  currentView: 'home' | 'search' | 'library' | 'playlist' | 'album' | 'artist';
  searchQuery: string;
  searchResults: {
    tracks: Track[];
    albums: Album[];
    artists: Artist[];
    playlists: Playlist[];
  };
  isLoading: boolean;
  error: string | null;
}

// Action types for state management
export type PlayerAction = 
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'NEXT' }
  | { type: 'PREVIOUS' }
  | { type: 'SET_TRACK'; payload: Track }
  | { type: 'SET_QUEUE'; payload: Track[] }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_REPEAT_MODE'; payload: PlayerState['repeatMode'] }
  | { type: 'TOGGLE_SHUFFLE' };

export type UIAction =
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_CURRENT_VIEW'; payload: UIState['currentView'] }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SEARCH_RESULTS'; payload: UIState['searchResults'] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}


