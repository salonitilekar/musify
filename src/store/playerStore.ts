import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PlayerState, PlayerAction, Track } from '@/types';
import { shuffleArray } from '@/utils';

interface PlayerStore extends PlayerState {
  // Actions
  play: () => void;
  pause: () => void;
  next: () => void;
  previous: () => void;
  setTrack: (track: Track) => void;
  setQueue: (tracks: Track[], index?: number) => void;
  addToQueue: (track: Track) => void;
  removeFromQueue: (index: number) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setRepeatMode: (mode: PlayerState['repeatMode']) => void;
  toggleShuffle: () => void;
  togglePlayPause: () => void;
}

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set, get) => ({
      // Initial state
      currentTrack: null,
      isPlaying: false,
      volume: 0.7,
      currentTime: 0,
      duration: 0,
      queue: [],
      currentIndex: 0,
      repeatMode: 'none',
      shuffleMode: false,

      // Actions
      play: () => set({ isPlaying: true }),
      
      pause: () => set({ isPlaying: false }),
      
      togglePlayPause: () => set((state) => ({ isPlaying: !state.isPlaying })),
      
      next: () => {
        const { queue, currentIndex, repeatMode, shuffleMode } = get();
        if (queue.length === 0) return;

        let nextIndex = currentIndex + 1;
        
        if (repeatMode === 'one') {
          nextIndex = currentIndex;
        } else if (repeatMode === 'all' && nextIndex >= queue.length) {
          nextIndex = 0;
        } else if (nextIndex >= queue.length) {
          return; // End of queue
        }

        const nextTrack = queue[nextIndex];
        set({
          currentTrack: nextTrack,
          currentIndex: nextIndex,
          isPlaying: true,
        });
      },
      
      previous: () => {
        const { queue, currentIndex, repeatMode } = get();
        if (queue.length === 0) return;

        let prevIndex = currentIndex - 1;
        
        if (repeatMode === 'one') {
          prevIndex = currentIndex;
        } else if (prevIndex < 0) {
          prevIndex = repeatMode === 'all' ? queue.length - 1 : 0;
        }

        const prevTrack = queue[prevIndex];
        set({
          currentTrack: prevTrack,
          currentIndex: prevIndex,
          isPlaying: true,
        });
      },
      
      setTrack: (track: Track) => {
        const { queue } = get();
        const index = queue.findIndex(t => t.id === track.id);
        
        set({
          currentTrack: track,
          currentIndex: index >= 0 ? index : 0,
          isPlaying: true,
        });
      },
      
      setQueue: (tracks: Track[], index = 0) => {
        const shuffledTracks = get().shuffleMode ? shuffleArray(tracks) : tracks;
        set({
          queue: shuffledTracks,
          currentIndex: index,
          currentTrack: shuffledTracks[index] || null,
        });
      },
      
      addToQueue: (track: Track) => {
        const { queue } = get();
        set({ queue: [...queue, track] });
      },
      
      removeFromQueue: (index: number) => {
        const { queue, currentIndex } = get();
        const newQueue = queue.filter((_, i) => i !== index);
        let newCurrentIndex = currentIndex;
        
        if (index < currentIndex) {
          newCurrentIndex = currentIndex - 1;
        } else if (index === currentIndex && newQueue.length > 0) {
          newCurrentIndex = Math.min(currentIndex, newQueue.length - 1);
        }
        
        set({
          queue: newQueue,
          currentIndex: newCurrentIndex,
          currentTrack: newQueue[newCurrentIndex] || null,
        });
      },
      
      setVolume: (volume: number) => set({ volume: Math.max(0, Math.min(1, volume)) }),
      
      setCurrentTime: (time: number) => set({ currentTime: time }),
      
      setRepeatMode: (mode: PlayerState['repeatMode']) => set({ repeatMode: mode }),
      
      toggleShuffle: () => {
        const { shuffleMode, queue, currentIndex } = get();
        const newShuffleMode = !shuffleMode;
        
        if (newShuffleMode) {
          // Shuffle the queue but keep current track at the beginning
          const currentTrack = queue[currentIndex];
          const otherTracks = queue.filter((_, i) => i !== currentIndex);
          const shuffledOthers = shuffleArray(otherTracks);
          const newQueue = [currentTrack, ...shuffledOthers];
          
          set({
            shuffleMode: newShuffleMode,
            queue: newQueue,
            currentIndex: 0,
          });
        } else {
          // Unshuffle - restore original order
          set({ shuffleMode: newShuffleMode });
        }
      },
    }),
    {
      name: 'player-storage',
      partialize: (state) => ({
        volume: state.volume,
        repeatMode: state.repeatMode,
        shuffleMode: state.shuffleMode,
      }),
    }
  )
);


