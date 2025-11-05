import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { Artist } from '@/types';
import { cn } from '@/utils';

interface ArtistCardProps {
  artist: Artist;
  size?: 'sm' | 'md' | 'lg';
}

export function ArtistCard({ artist, size = 'md' }: ArtistCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Play artist's top tracks
  };

  const handleClick = () => {
    navigate(`/artist/${artist.id}`);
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
          src={artist.image}
          alt={artist.name}
          className={cn(
            'w-full rounded-full object-cover',
            sizeClasses[size]
          )}
        />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-full">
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
          {artist.name}
        </h3>
        
        <p className="text-spotify-text-gray text-sm">
          Artist
        </p>
        
        {artist.followers && (
          <p className="text-spotify-text-gray text-xs">
            {artist.followers.toLocaleString()} followers
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className="flex space-x-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle follow/unfollow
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


