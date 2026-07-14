import { Home, Search, Library, Plus, Heart } from 'lucide-react'

const Sidebar = () => {
  const playlists = [
    { id: 1, name: 'Liked Songs', icon: Heart },
    { id: 2, name: 'Daily Mix 1', icon: null },
    { id: 3, name: 'Discover Weekly', icon: null },
    { id: 4, name: 'Release Radar', icon: null },
    { id: 5, name: 'Chill Vibes', icon: null },
    { id: 6, name: 'Workout Mix', icon: null },
    { id: 7, name: 'Focus Flow', icon: null },
    { id: 8, name: 'Late Night Jazz', icon: null },
  ]

  return (
    <div className="w-64 bg-black flex flex-col p-2 space-y-2">
      {/* Main Navigation */}
      <div className="bg-spotify-light rounded-lg p-4">
        <nav className="space-y-4">
          <a href="#" className="flex items-center space-x-3 text-white hover:text-white transition">
            <Home className="w-6 h-6" />
            <span className="font-semibold">Home</span>
          </a>
          <a href="#" className="flex items-center space-x-3 text-spotify-gray hover:text-white transition">
            <Search className="w-6 h-6" />
            <span className="font-semibold">Search</span>
          </a>
        </nav>
      </div>

      {/* Library */}
      <div className="bg-spotify-light rounded-lg p-4 flex-1 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3 text-spotify-gray hover:text-white transition cursor-pointer">
            <Library className="w-6 h-6" />
            <span className="font-semibold">Your Library</span>
          </div>
          <Plus className="w-5 h-5 text-spotify-gray hover:text-white transition cursor-pointer" />
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide space-y-2">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="flex items-center space-x-3 p-2 rounded-md hover:bg-spotify-lighter cursor-pointer transition"
            >
              {playlist.icon ? (
                <playlist.icon className="w-5 h-5 text-spotify-green" />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded flex items-center justify-center">
                  <span className="text-xs font-bold">🎵</span>
                </div>
              )}
              <span className="text-sm text-spotify-gray hover:text-white transition truncate">
                {playlist.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Sidebar
