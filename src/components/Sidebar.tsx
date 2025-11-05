import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Library, 
  Plus, 
  Heart,
  ChevronLeft,
  ChevronRight,
  Music
} from 'lucide-react';
import { cn } from '@/utils';
import { useUIStore } from '@/store/uiStore';
import { mockPlaylists } from '@/data/mockData';

export function Sidebar() {
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);

  const navigationItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Library, label: 'Your Library', path: '/library' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className={cn(
      'bg-spotify-black transition-all duration-300 flex flex-col',
      sidebarCollapsed ? 'w-16' : 'w-64'
    )}>
      {/* Logo and Toggle */}
      <div className="p-4 flex items-center justify-between">
        {!sidebarCollapsed && (
          <div className="flex items-center space-x-2">
            <Music className="w-8 h-8 text-spotify-green" />
            <span className="text-xl font-bold text-white">Musify</span>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-spotify-light-gray rounded-full transition-colors"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5 text-white" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-4 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center space-x-3 px-3 py-2 rounded-md transition-colors',
                isActive(item.path)
                  ? 'bg-spotify-light-gray text-white'
                  : 'text-spotify-text-gray hover:text-white hover:bg-spotify-light-gray'
              )}
            >
              <Icon className="w-6 h-6 flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="font-medium">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Playlists Section */}
      {!sidebarCollapsed && (
        <div className="flex-1 px-4 mt-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowCreatePlaylist(!showCreatePlaylist)}
              className="flex items-center space-x-2 text-spotify-text-gray hover:text-white transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Create Playlist</span>
            </button>
          </div>

          {/* Liked Songs */}
          <Link
            to="/playlist/liked"
            className="flex items-center space-x-3 px-3 py-2 rounded-md text-spotify-text-gray hover:text-white hover:bg-spotify-light-gray transition-colors mb-2"
          >
            <Heart className="w-5 h-5 text-spotify-green" />
            <span className="font-medium">Liked Songs</span>
          </Link>

          {/* User Playlists */}
          <div className="space-y-1 max-h-64 overflow-y-auto custom-scrollbar">
            {mockPlaylists.map((playlist) => (
              <Link
                key={playlist.id}
                to={`/playlist/${playlist.id}`}
                className={cn(
                  'block px-3 py-2 rounded-md text-spotify-text-gray hover:text-white hover:bg-spotify-light-gray transition-colors',
                  location.pathname === `/playlist/${playlist.id}` && 'text-white bg-spotify-light-gray'
                )}
              >
                <span className="font-medium truncate">{playlist.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Create Playlist Modal */}
      {showCreatePlaylist && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-spotify-light-gray rounded-lg p-6 w-96">
            <h3 className="text-white text-lg font-semibold mb-4">Create Playlist</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Playlist Name
                </label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="Enter playlist name"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Description (optional)
                </label>
                <textarea
                  className="input w-full h-20 resize-none"
                  placeholder="Add a description"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreatePlaylist(false)}
                  className="btn-ghost"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


