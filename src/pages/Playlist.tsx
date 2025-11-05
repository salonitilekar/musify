import { useParams } from 'react-router-dom';
import { Play, Heart, MoreHorizontal, Download, Share } from 'lucide-react';
import { TrackCard } from '@/components/TrackCard';
import { mockPlaylists } from '@/data/mockData';
import { usePlayerStore } from '@/store/playerStore';
import { formatTime } from '@/utils';

export function Playlist() {
  const { id } = useParams<{ id: string }>();
  const { setQueue } = usePlayerStore();
  
  const playlist = mockPlaylists.find(p => p.id === id);

  if (!playlist) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Playlist not found</h2>
          <p className="text-spotify-text-gray">The playlist you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const handlePlayAll = () => {
    setQueue(playlist.tracks, 0);
  };

  const totalDuration = playlist.tracks.reduce((acc, track) => acc + track.duration, 0);

  return (
    <div className="min-h-full bg-gradient-to-b from-spotify-medium-gray to-spotify-dark-gray">
      {/* Playlist Header */}
      <div className="bg-gradient-to-b from-spotify-green to-spotify-green-dark p-6">
        <div className="flex items-end space-x-6">
          {playlist.coverArt ? (
            <img
              src={playlist.coverArt}
              alt={playlist.name}
              className="w-48 h-48 rounded-lg shadow-2xl"
            />
          ) : (
            <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-spotify-green to-spotify-green-dark flex items-center justify-center shadow-2xl">
              <span className="text-white text-6xl font-bold">
                {playlist.name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          
          <div className="flex-1 text-white">
            <p className="text-sm font-medium mb-2">Playlist</p>
            <h1 className="text-5xl font-bold mb-4">{playlist.name}</h1>
            {playlist.description && (
              <p className="text-lg mb-4">{playlist.description}</p>
            )}
            <div className="flex items-center space-x-2 text-sm">
              <span className="font-medium">{playlist.owner}</span>
              <span>•</span>
              <span>{playlist.tracks.length} songs</span>
              <span>•</span>
              <span>{formatTime(totalDuration)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist Actions */}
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
          {playlist.tracks.map((track, index) => (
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
              
              <div className="hidden md:block text-spotify-text-gray text-sm">
                {track.album}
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


