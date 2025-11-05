import { useState } from 'react';
import { Plus, Search, Grid, List, Heart } from 'lucide-react';
import { TrackCard } from '@/components/TrackCard';
import { AlbumCard } from '@/components/AlbumCard';
import { PlaylistCard } from '@/components/PlaylistCard';
import { mockTracks, mockAlbums, mockPlaylists } from '@/data/mockData';

export function Library() {
  const [activeTab, setActiveTab] = useState<'playlists' | 'albums' | 'tracks'>('playlists');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'playlists', label: 'Playlists' },
    { id: 'albums', label: 'Albums' },
    { id: 'tracks', label: 'Songs' },
  ] as const;

  const renderContent = () => {
    const filteredItems = (items: any[]) => {
      if (!searchQuery.trim()) return items;
      return items.filter(item =>
        item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.title?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    };

    switch (activeTab) {
      case 'playlists':
        return (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-2'}>
            {filteredItems(mockPlaylists).map((playlist) => (
              viewMode === 'grid' ? (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ) : (
                <div key={playlist.id} className="flex items-center space-x-4 p-3 bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg cursor-pointer transition-colors">
                  {playlist.coverArt ? (
                    <img src={playlist.coverArt} alt={playlist.name} className="w-12 h-12 rounded object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded bg-gradient-to-br from-spotify-green to-spotify-green-dark flex items-center justify-center">
                      <span className="text-white text-lg font-bold">{playlist.name.charAt(0).toUpperCase()}</span>
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{playlist.name}</h3>
                    <p className="text-spotify-text-gray text-sm">{playlist.tracks.length} songs</p>
                  </div>
                </div>
              )
            ))}
          </div>
        );
      case 'albums':
        return (
          <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4' : 'space-y-2'}>
            {filteredItems(mockAlbums).map((album) => (
              viewMode === 'grid' ? (
                <AlbumCard key={album.id} album={album} />
              ) : (
                <div key={album.id} className="flex items-center space-x-4 p-3 bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg cursor-pointer transition-colors">
                  <img src={album.coverArt} alt={album.title} className="w-12 h-12 rounded object-cover" />
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{album.title}</h3>
                    <p className="text-spotify-text-gray text-sm">{album.artist} • {album.year}</p>
                  </div>
                </div>
              )
            ))}
          </div>
        );
      case 'tracks':
        return (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-2'}>
            {filteredItems(mockTracks).map((track) => (
              viewMode === 'grid' ? (
                <TrackCard key={track.id} track={track} />
              ) : (
                <div key={track.id} className="flex items-center space-x-4 p-3 bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg cursor-pointer transition-colors">
                  <img src={track.albumArt} alt={track.title} className="w-12 h-12 rounded object-cover" />
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{track.title}</h3>
                    <p className="text-spotify-text-gray text-sm">{track.artist} • {track.album}</p>
                  </div>
                  <span className="text-spotify-text-gray text-sm">{Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}</span>
                </div>
              )
            ))}
          </div>
        );
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-spotify-medium-gray to-spotify-dark-gray">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-bold text-white">Your Library</h1>
            <button className="p-2 bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-full transition-colors">
              <Plus className="w-5 h-5 text-white" />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-spotify-green text-white' : 'text-spotify-text-gray hover:text-white'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list' ? 'bg-spotify-green text-white' : 'text-spotify-text-gray hover:text-white'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-spotify-text-gray" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search in Your Library"
            className="w-full bg-spotify-light-gray text-white px-10 py-2 rounded-full placeholder-spotify-text-gray focus:outline-none focus:ring-2 focus:ring-spotify-green"
          />
        </div>

        {/* Tabs */}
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

        {/* Content */}
        {renderContent()}

        {/* Empty State */}
        {searchQuery.trim() && (
          <div className="text-center py-12">
            <p className="text-spotify-text-gray text-lg">No results found for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}


