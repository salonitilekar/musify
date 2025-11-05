import { useParams } from 'react-router-dom';
import { Play, Heart, MoreHorizontal, Download, Share } from 'lucide-react';
import { TrackCard } from '@/components/TrackCard';
import { mockAlbums } from '@/data/mockData';
import { usePlayerStore } from '@/store/playerStore';
import { formatTime } from '@/utils';

export function Album() {
  const { id } = useParams<{ id: string }>();
  const { setQueue } = usePlayerStore();
  
  const album = mockAlbums.find(a => a.id === id);

  if (!album) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Album not found</h2>
          <p className="text-spotify-text-gray">The album you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const handlePlayAll = () => {
    setQueue(album.tracks, 0);
  };

  const totalDuration = album.tracks.reduce((acc, track) => acc + track.duration, 0);

  return (
    <div className="min-h-full bg-gradient-to-b from-spotify-medium-gray to-spotify-dark-gray">
      {/* Album Header */}
      <div className="bg-gradient-to-b from-spotify-green to-spotify-green-dark p-6">
        <div className="flex items-end space-x-6">
          <img
            src={album.coverArt}
            alt={album.title}
            className="w-48 h-48 rounded-lg shadow-2xl"
          />
          
          <div className="flex-1 text-white">
            <p className="text-sm font-medium mb-2">Album</p>
            <h1 className="text-5xl font-bold mb-4">{album.title}</h1>
            <div className="flex items-center space-x-2 text-lg mb-4">
              <span className="font-medium">{album.artist}</span>
              <span>•</span>
              <span>{album.year}</span>
              {album.genre && (
                <>
                  <span>•</span>
                  <span>{album.genre}</span>
                </>
              )}
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <span>{album.tracks.length} songs</span>
              <span>•</span>
              <span>{formatTime(totalDuration)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Album Actions */}
      <div className="p-6">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={handlePlayAll}
            className="bg-spotify-green hover:bg-spotify-green-dark text-white rounded-full p-3 hover:scale-105 transition-all"
          >
            <Play className="w-6 h-6 ml-0.5" />
          </button>
          
          <button className="p-3 text-spotify-text-gray hover:text-white transition-colors">
            <Heart className="w-6 h-6" />
          </button>
          
          <button className="p-3 text-spotify-text-gray hover:text-white transition-colors">
            <Download className="w-6 h-6" />
          </button>
          
          <button className="p-3 text-spotify-text-gray hover:text-white transition-colors">
            <Share className="w-6 h-6" />
          </button>
          
          <button className="p-3 text-spotify-text-gray hover:text-white transition-colors ml-auto">
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>

        {/* Track List */}
        <div className="space-y-2">
          {album.tracks.map((track, index) => (
            <div
              key={track.id}
              className="flex items-center space-x-4 p-3 hover:bg-spotify-light-gray rounded-lg cursor-pointer transition-colors group"
            >
              <span className="text-spotify-text-gray text-sm w-8 text-center group-hover:hidden">
                {index + 1}
              </span>
              <button className="hidden group-hover:block w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 text-white ml-0.5" />
              </button>
              
              <img
                src={track.albumArt}
                alt={track.title}
                className="w-10 h-10 rounded object-cover"
              />
              
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">{track.title}</h3>
                <p className="text-spotify-text-gray text-sm truncate">{track.artist}</p>
              </div>
              
              <div className="text-spotify-text-gray text-sm">
                {formatTime(track.duration)}
              </div>
              
              <button className="p-2 text-spotify-text-gray hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


