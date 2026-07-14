import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Mic2, List, Maximize2, Heart } from 'lucide-react'
import { useState } from 'react'

const Player = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(30)

  return (
    <div className="h-20 bg-black border-t border-spotify-lighter px-4 flex items-center justify-between">
      {/* Currently Playing */}
      <div className="flex items-center space-x-4 w-1/4 min-w-[180px]">
        <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded flex items-center justify-center">
          <span className="text-xl">🎵</span>
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-semibold hover:underline cursor-pointer">Blinding Lights</p>
          <p className="text-xs text-spotify-gray hover:underline cursor-pointer">The Weeknd</p>
        </div>
        <button className="hidden sm:block text-spotify-gray hover:text-white transition">
          <Heart className="w-5 h-5" />
        </button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center flex-1 max-w-[722px]">
        <div className="flex items-center space-x-4 mb-2">
          <button className="text-spotify-gray hover:text-white transition">
            <Shuffle className="w-4 h-4" />
          </button>
          <button className="text-spotify-gray hover:text-white transition">
            <SkipBack className="w-5 h-5" />
          </button>
          <button
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="w-5 h-5 text-black" /> : <Play className="w-5 h-5 text-black fill-black ml-0.5" />}
          </button>
          <button className="text-spotify-gray hover:text-white transition">
            <SkipForward className="w-5 h-5" />
          </button>
          <button className="text-spotify-gray hover:text-white transition">
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center space-x-2 w-full">
          <span className="text-xs text-spotify-gray w-10 text-right">1:23</span>
          <div className="flex-1 h-1 bg-spotify-lighter rounded-full group cursor-pointer">
            <div
              className="h-full bg-white rounded-full relative group-hover:bg-spotify-green transition"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition" />
            </div>
          </div>
          <span className="text-xs text-spotify-gray w-10">3:45</span>
        </div>
      </div>

      {/* Volume & Other Controls */}
      <div className="flex items-center justify-end space-x-3 w-1/4 min-w-[180px]">
        <button className="hidden md:block text-spotify-gray hover:text-white transition">
          <Mic2 className="w-4 h-4" />
        </button>
        <button className="hidden md:block text-spotify-gray hover:text-white transition">
          <List className="w-4 h-4" />
        </button>
        <button className="hidden md:block text-spotify-gray hover:text-white transition">
          <Maximize2 className="w-4 h-4" />
        </button>
        <div className="flex items-center space-x-2">
          <Volume2 className="w-5 h-5 text-spotify-gray hover:text-white transition cursor-pointer" />
          <div className="w-24 h-1 bg-spotify-lighter rounded-full group cursor-pointer hidden sm:block">
            <div className="h-full bg-white rounded-full relative group-hover:bg-spotify-green transition" style={{ width: '70%' }}>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Player
