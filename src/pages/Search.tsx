import { useState, useEffect } from 'react';
import { Search as SearchIcon, Filter } from 'lucide-react';
import { TrackCard } from '@/components/TrackCard';
import { AlbumCard } from '@/components/AlbumCard';
import { PlaylistCard } from '@/components/PlaylistCard';
import { ArtistCard } from '@/components/ArtistCard';
import { mockTracks, mockAlbums, mockPlaylists, mockArtists } from '@/data/mockData';
import { searchItems } from '@/utils';
import { useUIStore } from '@/store/uiStore';

export function Search() {
  const { searchQuery, setSearchQuery } = useUIStore();
  const [activeTab, setActiveTab] = useState<'all' | 'tracks' | 'albums' | 'artists' | 'playlists'>('all');
  const [searchResults, setSearchResults] = useState({
    tracks: mockTracks,
    albums: mockAlbums,
    artists: mockArtists,
    playlists: mockPlaylists,
  });

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({
        tracks: mockTracks,
        albums: mockAlbums,
        artists: mockArtists,
        playlists: mockPlaylists,
      });
      return;
    }

    const filteredTracks = searchItems(mockTracks, searchQuery, ['title', 'artist', 'album']);
    const filteredAlbums = searchItems(mockAlbums, searchQuery, ['title', 'artist']);
    const filteredArtists = searchItems(mockArtists, searchQuery, ['name']);
    const filteredPlaylists = searchItems(mockPlaylists, searchQuery, ['name', 'description']);

    setSearchResults({
      tracks: filteredTracks,
      albums: filteredAlbums,
      artists: filteredArtists,
      playlists: filteredPlaylists,
    });
  }, [searchQuery]);

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'tracks', label: 'Songs' },
    { id: 'albums', label: 'Albums' },
    { id: 'artists', label: 'Artists' },
    { id: 'playlists', label: 'Playlists' },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'tracks':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchResults.tracks.map((track) => (
              <TrackCard key={track.id} track={track} showAlbumArt={false} />
            ))}
          </div>
        );
      case 'albums':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {searchResults.albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        );
      case 'artists':
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {searchResults.artists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        );
      case 'playlists':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {searchResults.playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        );
      default:
        return (
          <div className="space-y-8">
            {/* Top Results */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Top Results</h2>
              <div className="space-y-4">
                {searchResults.tracks.slice(0, 3).map((track) => (
                  <div key={track.id} className="flex items-center space-x-4 p-3 bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg cursor-pointer transition-colors">
                    <img src={track.albumArt} alt={track.title} className="w-12 h-12 rounded object-cover" />
                    <div className="flex-1">
                      <h3 className="text-white font-medium">{track.title}</h3>
                      <p className="text-spotify-text-gray text-sm">{track.artist}</p>
                    </div>
                    <span className="text-spotify-text-gray text-sm">Song</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Songs */}
            {searchResults.tracks.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Songs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchResults.tracks.slice(0, 6).map((track) => (
                    <TrackCard key={track.id} track={track} showAlbumArt={false} />
                  ))}
                </div>
              </section>
            )}

            {/* Albums */}
            {searchResults.albums.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Albums</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {searchResults.albums.slice(0, 4).map((album) => (
                    <AlbumCard key={album.id} album={album} />
                  ))}
                </div>
              </section>
            )}

            {/* Artists */}
            {searchResults.artists.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Artists</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {searchResults.artists.slice(0, 4).map((artist) => (
                    <ArtistCard key={artist.id} artist={artist} />
                  ))}
                </div>
              </section>
            )}

            {/* Playlists */}
            {searchResults.playlists.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">Playlists</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchResults.playlists.slice(0, 3).map((playlist) => (
                    <PlaylistCard key={playlist.id} playlist={playlist} />
                  ))}
                </div>
              </section>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-spotify-medium-gray to-spotify-dark-gray">
      <div className="p-6">
        {/* Search Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-4">Search</h1>
          
          {/* Search Input */}
          <div className="relative max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-spotify-text-gray" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What do you want to listen to?"
              className="w-full bg-white text-black px-10 py-3 rounded-full placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify-green"
            />
          </div>
        </div>

        {/* Search Tabs */}
        <div className="flex items-center space-x-6 mb-6 border-b border-spotify-lighter-gray">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-white border-b-2 border-white'
                  : 'text-spotify-text-gray hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Results */}
        {searchQuery.trim() ? (
          renderContent()
        ) : (
          <div className="space-y-8">
            {/* Browse Categories */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Browse all</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {[
                  { name: 'Pop', color: 'from-purple-500 to-pink-500' },
                  { name: 'Hip-Hop', color: 'from-orange-500 to-red-500' },
                  { name: 'Rock', color: 'from-gray-600 to-gray-800' },
                  { name: 'Jazz', color: 'from-blue-500 to-purple-500' },
                  { name: 'Classical', color: 'from-yellow-500 to-orange-500' },
                  { name: 'Electronic', color: 'from-green-500 to-blue-500' },
                  { name: 'Country', color: 'from-red-500 to-yellow-500' },
                  { name: 'R&B', color: 'from-pink-500 to-purple-500' },
                ].map((category) => (
                  <div
                    key={category.name}
                    className={`bg-gradient-to-br ${category.color} rounded-lg p-4 cursor-pointer hover:scale-105 transition-transform`}
                  >
                    <h3 className="text-white font-bold text-lg">{category.name}</h3>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent Searches */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Recent searches</h2>
              <div className="space-y-2">
                {['The Weeknd', 'Dua Lipa', 'Ed Sheeran'].map((search) => (
                  <button
                    key={search}
                    onClick={() => setSearchQuery(search)}
                    className="block w-full text-left p-3 bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg transition-colors"
                  >
                    <span className="text-white">{search}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}


