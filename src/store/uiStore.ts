import { create } from 'zustand';
import { UIState, UIAction } from '@/types';

interface UIStore extends UIState {
  // Actions
  toggleSidebar: () => void;
  setCurrentView: (view: UIState['currentView']) => void;
  setSearchQuery: (query: string) => void;
  setSearchResults: (results: UIState['searchResults']) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearSearch: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  // Initial state
  sidebarCollapsed: false,
  currentView: 'home',
  searchQuery: '',
  searchResults: {
    tracks: [],
    albums: [],
    artists: [],
    playlists: [],
  },
  isLoading: false,
  error: null,

  // Actions
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  
  setCurrentView: (view) => set({ currentView: view }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSearchResults: (results) => set({ searchResults: results }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  clearSearch: () => set({
    searchQuery: '',
    searchResults: {
      tracks: [],
      albums: [],
      artists: [],
      playlists: [],
    },
  }),
}));


