# Spotify Clone Frontend

A modern Spotify clone built with React, Vite, TailwindCSS, and Lucide icons.

## Features

- **Responsive Layout**: Sidebar navigation, main content area, and bottom player
- **Spotify-like Design**: Dark theme with authentic Spotify color scheme
- **Interactive Components**: Hover effects, play buttons, and smooth transitions
- **Time-based Greetings**: Dynamic greeting based on time of day
- **Playlist Cards**: Visual playlist cards with gradient backgrounds
- **Player Controls**: Full-featured player with progress bar and volume control

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## Project Structure

```
spotify/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx      # Navigation sidebar with playlists
│   │   ├── MainContent.jsx  # Main content area with playlists/albums
│   │   └── Player.jsx       # Bottom player controls
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles with Tailwind
├── public/                  # Static assets
├── index.html              # HTML template
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies and scripts
```

## Customization

### Colors
Custom Spotify colors are defined in `tailwind.config.js`:
- `spotify-black`: #000000
- `spotify-dark`: #121212
- `spotify-light`: #282828
- `spotify-lighter`: #404040
- `spotify-green`: #1DB954
- `spotify-white`: #FFFFFF
- `spotify-gray`: #B3B3B3

### Components
- **Sidebar**: Contains navigation links and user playlists
- **MainContent**: Displays greeting, recently played, and personalized playlists
- **Player**: Shows current track info, playback controls, and volume

## Future Enhancements

- Search functionality with real API integration
- Audio playback with actual music files
- User authentication
- Playlist creation and management
- Album/artist pages
- Responsive mobile design improvements
