import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { Search } from '@/pages/Search';
import { Library } from '@/pages/Library';
import { Playlist } from '@/pages/Playlist';
import { Album } from '@/pages/Album';
import { Artist } from '@/pages/Artist';
import { Player } from '@/components/Player';
import { ChatInterface } from '@/components/ChatInterface';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-spotify-dark-gray relative">
        <Layout>
          <div className="pb-24">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/library" element={<Library />} />
              <Route path="/playlist/:id" element={<Playlist />} />
              <Route path="/album/:id" element={<Album />} />
              <Route path="/artist/:id" element={<Artist />} />
            </Routes>
          </div>
        </Layout>
        <Player />
        <ChatInterface />
      </div>
    </Router>
  );
}

export default App;


