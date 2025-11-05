import { useParams } from 'react-router-dom';
import { Play, Heart, MoreHorizontal, Share, Users } from 'lucide-react';
import { AlbumCard } from '@/components/AlbumCard';
import { TrackCard } from '@/components/TrackCard';
import { mockArtists, mockTracks } from '@/data/mockData';
import { usePlayerStore } from '@/store/playerStore';

export function Artist() {
  const { id } = useParams<{ id: string }>();
  const { setQueue } = usePlayerStore();
  
  const artist = mockArtists.find(a => a.id === id);

  if (!artist) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Artist not found</h2>
          <p className="text-spotify-text-gray">The artist you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const handlePlayTopTracks = () => {
    const topTracks = mockTracks.filter(track => track.artist === artist.name);
    setQueue(topTracks, 0);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-spotify-medium-gray to-spotify-dark-gray">
      {/* Artist Header */}
      <div className="bg-gradient-to-b from-spotify-green to-spotify-green-dark p-6">
        <div className="flex items-end space-x-6">
          <img
            src={artist.image}
            alt={artist.name}
            className="w-48 h-48 rounded-full shadow-2xl"
          />
          
          <div className="flex-1 text-white">
            <p className="text-sm font-medium mb-2">Artist</p>
            <h1 className="text-5xl font-bold mb-4">{artist.name}</h1>
            {artist.followers && (
              <div className="flex items-center space-x-2 text-lg mb-4">
                <Users className="w-5 h-5" />
                <span>{artist.followers.toLocaleString()} followers</span>
              </div>
            )}
            {artist.genres && artist.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {artist.genres.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Artist Actions */}
      <div className="p-6">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={handlePlayTopTracks}
            className="bg-spotify-green hover:bg-spotify-green-dark text-white rounded-full p-3 hover:scale-105 transition-all"
          >
            <Play className="w-6 h-6 ml-0.5" />
          </button>
          
          <button className="p-3 text-spotify-text-gray hover:text-white transition-colors">
            <Heart className="w-6 h-6" />
          </button>
          
          <button className="p-3 text-spotify-text-gray hover:text-white transition-colors">
            <Share className="w-6 h-6" />
          </button>
          
          <button className="p-3 text-spotify-text-gray hover:text-white transition-colors ml-auto">
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>

        {/* Popular Tracks */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Popular</h2>
          <div className="space-y-2">
            {mockTracks
              .filter(track => track.artist === artist.name)
              .slice(0, 5)
              .map((track, index) => (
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
                    <p className="text-spotify-text-gray text-sm truncate">{track.album}</p>
                  </div>
                  
                  <button className="p-2 text-spotify-text-gray hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              ))}
          </div>
        </section>

        {/* Albums */}
        {artist.albums.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Albums</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {artist.albums.map((album) => (
                <AlbumCard key={album.id} album={album} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}


