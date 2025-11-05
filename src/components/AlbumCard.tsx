import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { Album } from '@/types';
import { usePlayerStore } from '@/store/playerStore';
import { cn } from '@/utils';

interface AlbumCardProps {
  album: Album;
  size?: 'sm' | 'md' | 'lg';
}

export function AlbumCard({ album, size = 'md' }: AlbumCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  const { setQueue } = usePlayerStore();

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQueue(album.tracks, 0);
  };

  const handleClick = () => {
    navigate(`/album/${album.id}`);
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
      className="group relative bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg transition-all duration-200 cursor-pointer p-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className="relative mb-3">
        <img
          src={album.coverArt}
          alt={album.title}
          className={cn(
            'w-full rounded object-cover',
            sizeClasses[size]
          )}
        />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200">
          <button
            onClick={handlePlay}
            className="bg-spotify-green rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
          >
            <Play className="w-4 h-4 text-white ml-0.5" />
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className={cn(
          'text-white font-medium truncate',
          textSizeClasses[size]
        )}>
          {album.title}
        </h3>
        
        <p className="text-spotify-text-gray text-sm truncate">
          {album.artist}
        </p>
        
        <p className="text-spotify-text-gray text-xs">
          {album.year} • {album.tracks.length} songs
        </p>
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
    </div>
  );
}


