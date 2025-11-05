import { useState } from 'react';
import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react';
import { Track } from '@/types';
import { usePlayerStore } from '@/store/playerStore';
import { cn } from '@/utils';

interface TrackCardProps {
  track: Track;
  showAlbumArt?: boolean;
  showArtist?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function TrackCard({ 
  track, 
  showAlbumArt = true, 
  showArtist = true,
  size = 'md'
}: TrackCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { currentTrack, isPlaying, setTrack, togglePlayPause } = usePlayerStore();
  
  const isCurrentTrack = currentTrack?.id === track.id;
  const isCurrentlyPlaying = isCurrentTrack && isPlaying;

  const handlePlay = () => {
    if (isCurrentTrack) {
      togglePlayPause();
    } else {
      setTrack(track);
    }
  };

  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-40 h-40',
    lg: 'w-48 h-48'
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div
      className={cn(
        'group relative bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg transition-all duration-200 cursor-pointer',
        showAlbumArt ? 'p-4' : 'p-3'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePlay}
    >
      {showAlbumArt && (
        <div className="relative mb-3">
          <img
            src={track.albumArt}
            alt={track.title}
            className={cn(
              'w-full rounded object-cover',
              sizeClasses[size]
            )}
          />
          
          {/* Play Button Overlay */}
          <div className={cn(
            'absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200',
            isCurrentlyPlaying && 'bg-opacity-50'
          )}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePlay();
              }}
              className={cn(
                'bg-spotify-green rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110',
                isCurrentlyPlaying && 'opacity-100'
              )}
            >
              {isCurrentlyPlaying ? (
                <Pause className="w-4 h-4 text-white" />
              ) : (
                <Play className="w-4 h-4 text-white ml-0.5" />
              )}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-1">
        <h3 className={cn(
          'text-white font-medium truncate',
          textSizeClasses[size]
        )}>
          {track.title}
        </h3>
        
        {showArtist && (
          <p className="text-spotify-text-gray text-sm truncate">
            {track.artist}
          </p>
        )}
        
        {track.album && (
          <p className="text-spotify-text-gray text-xs truncate">
            {track.album}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className="flex space-x-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle like/unlike
            }}
            className="p-1 hover:text-spotify-green transition-colors"
          >
            <Heart className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle more options
            }}
            className="p-1 hover:text-white transition-colors"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Playing Indicator */}
      {isCurrentlyPlaying && (
        <div className="absolute top-2 left-2">
          <div className="w-2 h-2 bg-spotify-green rounded-full animate-pulse" />
        </div>
      )}
    </div>
  );
}


