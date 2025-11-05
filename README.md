# Musify - Music for Mental Wellness 🎵💚

A mental health-focused music player built with React, TypeScript, and Tailwind CSS. Musify combines music streaming with an AI chat assistant that detects your mood and recommends personalized playlists to help you feel better.

## 🌟 Key Features

### Mental Health & Wellness
- **AI Mood Assistant**: Chat with an intelligent assistant that understands how you're feeling
- **Mood Detection**: Advanced natural language processing to detect emotions from your messages
- **Personalized Recommendations**: Music recommendations based on your current mood and needs
- **Wellness Tracking**: Track your mood over time to understand patterns
- **Contextual Support**: Get music recommendations for specific activities (study, workout, sleep)

### Music Player Features
- **Full Audio Player**: Play/pause, skip, volume control, progress tracking
- **Mood-Based Playlists**: Automatically generated playlists based on detected mood
- **Smart Queue Management**: Intelligent music queuing with shuffle and repeat modes
- **Search & Discovery**: Find music across tracks, albums, artists, and playlists
- **Personal Library**: Save your favorite tracks and create custom playlists

### AI Chat Assistant
- **Conversational Interface**: Natural, empathetic conversations
- **Mood Assessment**: Asks thoughtful questions to understand your emotional state
- **Immediate Support**: Quick mood-based music recommendations
- **Privacy-First**: Your conversations are private and secure

### Player Features
- Play/pause, next/previous track controls
- Volume control with mute functionality
- Progress bar with seek functionality
- Repeat modes (none, one, all)
- Shuffle mode
- Queue management
- Real-time progress tracking

### UI/UX Features
- Dark theme inspired by Spotify's design
- Smooth animations and transitions
- Hover effects and interactive elements
- Custom scrollbars
- Responsive grid layouts
- Loading states and error handling

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand for lightweight state management
- **Routing**: React Router DOM for navigation
- **Icons**: Lucide React for consistent iconography
- **Build Tool**: Vite for fast development and building
- **Audio**: HTML5 Audio API for music playback

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd musify
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── Header.tsx      # Top navigation header
│   ├── Player.tsx      # Audio player component
│   └── *Card.tsx       # Card components for different content types
├── pages/              # Page components
│   ├── Home.tsx        # Home page
│   ├── Search.tsx      # Search page
│   ├── Library.tsx     # User library page
│   ├── Playlist.tsx    # Individual playlist page
│   ├── Album.tsx       # Individual album page
│   └── Artist.tsx      # Individual artist page
├── store/              # State management
│   ├── playerStore.ts  # Audio player state
│   └── uiStore.ts      # UI state management
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── data/               # Mock data for development
└── App.tsx            # Main application component
```

## 🎨 Design System

### Colors
- **Primary Green**: `#1db954` (Spotify Green)
- **Background**: `#121212` (Dark Gray)
- **Surface**: `#181818` (Medium Gray)
- **Cards**: `#282828` (Light Gray)
- **Text**: `#ffffff` (White) / `#b3b3b3` (Gray)

### Typography
- **Font Family**: Inter, Circular, Helvetica, Arial
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Buttons**: Primary, Secondary, Ghost variants
- **Cards**: Hover effects with smooth transitions
- **Inputs**: Custom styled form elements
- **Scrollbars**: Custom styled scrollbars

## 🔧 Architecture

### State Management
The application uses Zustand for state management with two main stores:

1. **Player Store**: Manages audio playback state, queue, and player controls
2. **UI Store**: Manages UI state like sidebar collapse, current view, and search

### Component Architecture
- **Layout Components**: Handle overall page structure
- **Card Components**: Reusable components for displaying content
- **Page Components**: Full-page views for different sections
- **Utility Components**: Shared functionality and helpers

### Audio Handling
- Uses HTML5 Audio API for music playback
- Custom audio controls with progress tracking
- Queue management with shuffle and repeat modes
- Volume control and mute functionality

## 🎯 Key Learning Concepts

This project demonstrates several important web development concepts:

### React Patterns
- **Functional Components**: Modern React with hooks
- **Custom Hooks**: Reusable stateful logic
- **Context API**: State sharing across components
- **Error Boundaries**: Error handling and fallbacks

### TypeScript
- **Type Safety**: Comprehensive type definitions
- **Interface Design**: Well-structured data models
- **Generic Types**: Reusable type patterns
- **Type Guards**: Runtime type checking

### State Management
- **Zustand**: Lightweight state management
- **Persistence**: Local storage integration
- **Actions**: Predictable state updates
- **Selectors**: Efficient state access

### UI/UX Design
- **Design Systems**: Consistent visual language
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Keyboard navigation and screen readers
- **Performance**: Optimized rendering and animations

## 🚧 Future Enhancements

- **User Authentication**: Login/signup functionality
- **Real Music Data**: Integration with music APIs
- **Offline Support**: Service worker for offline playback
- **Social Features**: Sharing and collaboration
- **Advanced Search**: Filters and sorting options
- **Playlist Collaboration**: Multi-user playlist editing
- **Music Recommendations**: AI-powered suggestions

## 📝 Development Notes

### Mock Data
The application currently uses mock data for development. This includes:
- Sample tracks with metadata
- Mock playlists and albums
- Artist information
- User data

### Audio Files
For development, you'll need to add sample audio files to the `public/audio/` directory. The mock data references these files.

### Customization
The design system is easily customizable through:
- Tailwind configuration
- CSS custom properties
- Component variants
- Theme configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is for educational purposes. Please respect Spotify's terms of service and copyright policies.

## 🙏 Acknowledgments

- Inspired by Spotify's design and functionality
- Uses Spotify's color palette and design principles
- Built with modern web development best practices


