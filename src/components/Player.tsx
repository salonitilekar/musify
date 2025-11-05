import { useEffect, useRef, useState } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Repeat,
  Shuffle,
  Heart,
  MoreHorizontal
} from 'lucide-react';
import { cn, formatTime } from '@/utils';
import { usePlayerStore } from '@/store/playerStore';

export function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  
  const {
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    queue,
    currentIndex,
    repeatMode,
    shuffleMode,
    play,
    pause,
    togglePlayPause,
    next,
    previous,
    setVolume,
    setCurrentTime,
    setRepeatMode,
    toggleShuffle,
  } = usePlayerStore();

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setCurrentTime(0);
    };

    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        next();
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [repeatMode, next, setCurrentTime]);

  // Play/pause audio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (isPlaying) {
      audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  // Update audio source when track changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    audio.src = currentTrack.audioUrl;
    audio.load();
  }, [currentTrack]);

  // Update volume
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
  }, [volume]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (audio) {
      const newTime = parseFloat(e.target.value);
      audio.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  const toggleMute = () => {
    setVolume(volume > 0 ? 0 : 0.7);
  };

  const cycleRepeatMode = () => {
    const modes: Array<'none' | 'one' | 'all'> = ['none', 'all', 'one'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setRepeatMode(modes[nextIndex]);
  };

  if (!currentTrack) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-spotify-black border-t border-spotify-lighter-gray px-4 py-2 z-40">
      <audio ref={audioRef} preload="metadata" />
      
      {/* Progress Bar */}
      <div className="mb-2">
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="w-full h-1 bg-spotify-lighter-gray rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #1db954 0%, #1db954 ${(currentTime / duration) * 100}%, #404040 ${(currentTime / duration) * 100}%, #404040 100%)`
          }}
        />
      </div>

      <div className="flex items-center justify-between">
        {/* Track Info */}
        <div className="flex items-center space-x-3 min-w-0 flex-1">
          <img
            src={currentTrack.albumArt}
            alt={currentTrack.title}
            className="w-12 h-12 rounded object-cover"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-white font-medium truncate">{currentTrack.title}</h4>
            <p className="text-spotify-text-gray text-sm truncate">{currentTrack.artist}</p>
          </div>
          <button className="p-1 hover:text-spotify-green transition-colors">
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleShuffle}
            className={cn(
              'p-2 hover:text-white transition-colors',
              shuffleMode ? 'text-spotify-green' : 'text-spotify-text-gray'
            )}
          >
            <Shuffle className="w-4 h-4" />
          </button>
          
          <button
            onClick={previous}
            className="p-2 text-spotify-text-gray hover:text-white transition-colors"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button
            onClick={togglePlayPause}
            className="p-2 bg-white text-black rounded-full hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
          
          <button
            onClick={next}
            className="p-2 text-spotify-text-gray hover:text-white transition-colors"
          >
            <SkipForward className="w-5 h-5" />
          </button>
          
          <button
            onClick={cycleRepeatMode}
            className={cn(
              'p-2 hover:text-white transition-colors',
              repeatMode !== 'none' ? 'text-spotify-green' : 'text-spotify-text-gray'
            )}
          >
            <Repeat className="w-4 h-4" />
            {repeatMode === 'one' && (
              <span className="absolute -bottom-1 -right-1 text-xs">1</span>
            )}
          </button>
        </div>

        {/* Volume and Additional Controls */}
        <div className="flex items-center space-x-2 min-w-0 flex-1 justify-end">
          <button className="p-1 text-spotify-text-gray hover:text-white transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
          
          <div className="relative">
            <button
              onClick={toggleMute}
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
              className="p-1 text-spotify-text-gray hover:text-white transition-colors"
            >
              {volume > 0 ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
            
            {showVolumeSlider && (
              <div className="absolute bottom-full right-0 mb-2 bg-spotify-light-gray rounded-lg p-3 shadow-lg">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-24 h-1 bg-spotify-lighter-gray rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #1db954 0%, #1db954 ${volume * 100}%, #404040 ${volume * 100}%, #404040 100%)`
                  }}
                />
              </div>
            )}
          </div>
          
          <span className="text-spotify-text-gray text-sm min-w-0">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #1db954;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.2s;
        }
        
        .slider:hover::-webkit-slider-thumb {
          opacity: 1;
        }
        
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #1db954;
          cursor: pointer;
          border: none;
          opacity: 0;
          transition: opacity 0.2s;
        }
        
        .slider:hover::-moz-range-thumb {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}


