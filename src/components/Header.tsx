import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowLeft, ArrowRight, User } from 'lucide-react';
import { cn } from '@/utils';
import { useUIStore } from '@/store/uiStore';

export function Header() {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery, setCurrentView } = useUIStore();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentView('search');
      navigate('/search');
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleForward = () => {
    navigate(1);
  };

  return (
    <header className="bg-spotify-black bg-opacity-80 backdrop-blur-sm px-6 py-4 flex items-center justify-between">
      {/* Navigation Controls */}
      <div className="flex items-center space-x-4">
        <button
          onClick={handleBack}
          className="p-2 bg-spotify-black bg-opacity-70 rounded-full hover:bg-opacity-100 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={handleForward}
          className="p-2 bg-spotify-black bg-opacity-70 rounded-full hover:bg-opacity-100 transition-all"
        >
          <ArrowRight className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-md mx-8">
        <form onSubmit={handleSearch} className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-spotify-text-gray" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What do you want to listen to?"
              className="w-full bg-white text-black px-10 py-2 rounded-full placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify-green"
            />
          </div>
        </form>
      </div>

      {/* User Menu */}
      <div className="relative">
        <button
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="flex items-center space-x-2 bg-spotify-black bg-opacity-70 hover:bg-opacity-100 rounded-full p-1 transition-all"
        >
          <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-medium hidden md:block">User</span>
        </button>

        {/* User Dropdown Menu */}
        {showUserMenu && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-spotify-light-gray rounded-lg shadow-lg py-2 z-50">
            <button className="w-full text-left px-4 py-2 text-white hover:bg-spotify-lighter-gray transition-colors">
              Account
            </button>
            <button className="w-full text-left px-4 py-2 text-white hover:bg-spotify-lighter-gray transition-colors">
              Profile
            </button>
            <button className="w-full text-left px-4 py-2 text-white hover:bg-spotify-lighter-gray transition-colors">
              Settings
            </button>
            <hr className="my-2 border-spotify-lighter-gray" />
            <button className="w-full text-left px-4 py-2 text-white hover:bg-spotify-lighter-gray transition-colors">
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}


