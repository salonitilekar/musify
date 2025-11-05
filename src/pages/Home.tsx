import { useEffect } from 'react';
import { TrackCard } from '@/components/TrackCard';
import { AlbumCard } from '@/components/AlbumCard';
import { PlaylistCard } from '@/components/PlaylistCard';
import { ArtistCard } from '@/components/ArtistCard';
import { mockTracks, mockAlbums, mockPlaylists, mockArtists } from '@/data/mockData';
import { usePlayerStore } from '@/store/playerStore';

export function Home() {
  const { setQueue } = usePlayerStore();

  // Recent tracks
  const recentTracks = mockTracks.slice(0, 6);
  
  // Featured albums
  const featuredAlbums = mockAlbums.slice(0, 4);
  
  // Made for you playlists
  const madeForYouPlaylists = mockPlaylists.slice(0, 3);
  
  // Popular artists
  const popularArtists = mockArtists.slice(0, 4);

  const handlePlayAll = () => {
    setQueue(mockTracks, 0);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-spotify-medium-gray to-spotify-dark-gray">
      <div className="p-6 space-y-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-spotify-green to-spotify-green-dark rounded-lg p-8 text-white">
          <div className="flex items-center space-x-3 mb-4">
            <span className="text-5xl">💚</span>
            <div>
              <h1 className="text-4xl font-bold">Welcome to Musify</h1>
              <p className="text-xl opacity-90">Music for your mental wellness</p>
            </div>
          </div>
          <p className="text-lg mb-6">
            Chat with our mood assistant to find the perfect music for how you're feeling right now. 
            We're here to help you feel better through the power of music.
          </p>
          <div className="flex items-center space-x-4">
            <button
              onClick={handlePlayAll}
              className="btn-primary text-lg px-6 py-3"
            >
              Play Relaxing Mix
            </button>
            <p className="text-sm opacity-80">
              💬 Click the chat button in the bottom right to talk with our mood assistant
            </p>
          </div>
        </div>

        {/* Mood-Based Quick Actions */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">How are you feeling?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { mood: 'happy', emoji: '😊', label: 'Happy', color: 'from-yellow-400 to-orange-400' },
              { mood: 'calm', emoji: '😌', label: 'Calm', color: 'from-blue-400 to-purple-400' },
              { mood: 'energetic', emoji: '⚡', label: 'Energetic', color: 'from-red-400 to-pink-400' },
              { mood: 'sad', emoji: '😢', label: 'Need Support', color: 'from-gray-400 to-blue-400' },
              { mood: 'focused', emoji: '🎯', label: 'Focus', color: 'from-green-400 to-teal-400' },
            ].map(({ mood, emoji, label, color }) => (
              <div
                key={mood}
                className={`bg-gradient-to-br ${color} rounded-lg p-4 cursor-pointer hover:scale-105 transition-transform text-white text-center`}
                onClick={() => {
                  // Could trigger chat with mood pre-selected
                  window.dispatchEvent(new CustomEvent('openChat', { detail: { mood } }));
                }}
              >
                <div className="text-3xl mb-2">{emoji}</div>
                <div className="font-semibold">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Recently Played */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Recently Played</h2>
            <button className="text-spotify-text-gray hover:text-white transition-colors">
              See all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {recentTracks.map((track) => (
              <TrackCard key={track.id} track={track} />
            ))}
          </div>
        </section>

        {/* Made for You */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Made for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {madeForYouPlaylists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>

        {/* Featured Albums */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Featured Albums</h2>
            <button className="text-spotify-text-gray hover:text-white transition-colors">
              See all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredAlbums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>

        {/* Popular Artists */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Popular Artists</h2>
            <button className="text-spotify-text-gray hover:text-white transition-colors">
              See all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularArtists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>

        {/* Quick Access */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg p-6 cursor-pointer transition-colors">
              <h3 className="text-white text-lg font-semibold mb-2">Your Library</h3>
              <p className="text-spotify-text-gray">Access your saved songs, albums, and playlists</p>
            </div>
            <div className="bg-spotify-light-gray hover:bg-spotify-lighter-gray rounded-lg p-6 cursor-pointer transition-colors">
              <h3 className="text-white text-lg font-semibold mb-2">Discover</h3>
              <p className="text-spotify-text-gray">Find new music and artists</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


