import { Play, Shuffle, Repeat } from 'lucide-react'

const MainContent = () => {
  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  const recentlyPlayed = [
    { id: 1, name: 'Liked Songs', image: 'https://misc.scdn.co/liked-songs/liked-songs-640.png', color: 'from-purple-700' },
    { id: 2, name: 'Daily Mix 1', image: 'https://dailymix-images.scdn.co/v2/img/ab6761610000e5ebf1e0e7d7b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5b5/1/en/default', color: 'from-blue-600' },
    { id: 3, name: 'Discover Weekly', image: 'https://newjams-images.scdn.co/image/ab676477000033ad/dt/v3/discover-weekly/aAb7e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8', color: 'from-green-600' },
    { id: 4, name: 'Release Radar', image: 'https://newjams-images.scdn.co/image/ab676477000033ad/dt/v3/release-radar/aAb7e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8', color: 'from-orange-600' },
    { id: 5, name: 'Chill Hits', image: 'https://i.scdn.co/image/ab67616d00001e02ff9ca10b55ce82ae553c8228', color: 'from-cyan-600' },
    { id: 6, name: 'Rock Classics', image: 'https://i.scdn.co/image/ab67616d00001e02ff9ca10b55ce82ae553c8228', color: 'from-red-600' },
  ]

  const madeForYou = [
    { id: 1, name: 'Daily Mix 1', description: 'The Weeknd, Drake, Post Malone' },
    { id: 2, name: 'Daily Mix 2', description: 'Ed Sheeran, Coldplay, Imagine Dragons' },
    { id: 3, name: 'Daily Mix 3', description: 'Taylor Swift, Ariana Grande, Dua Lipa' },
    { id: 4, name: 'Daily Mix 4', description: 'Eminem, Kendrick Lamar, J. Cole' },
  ]

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-light to-spotify-dark overflow-y-auto scrollbar-hide">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-spotify-dark/95 backdrop-blur-sm p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/60 transition">
            <span className="text-sm">←</span>
          </button>
          <button className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/60 transition">
            <span className="text-sm">→</span>
          </button>
        </div>
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 text-sm font-semibold text-white hover:scale-105 transition">
            Upgrade
          </button>
          <button className="w-8 h-8 rounded-full bg-spotify-green flex items-center justify-center font-bold">
            V
          </button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Greeting Section */}
        <section>
          <h1 className="text-3xl font-bold mb-6">{greeting()}</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {recentlyPlayed.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition cursor-pointer group"
              >
                <div className={`relative mb-4 aspect-square rounded-md bg-gradient-to-br ${item.color} to-spotify-dark overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:scale-105 translate-y-2 group-hover:translate-y-0">
                    <Play className="w-5 h-5 text-black fill-black" />
                  </button>
                </div>
                <h3 className="font-semibold truncate">{item.name}</h3>
                <p className="text-sm text-spotify-gray truncate">Playlist</p>
              </div>
            ))}
          </div>
        </section>

        {/* Made For You Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold hover:underline cursor-pointer">Made For You</h2>
            <span className="text-sm text-spotify-gray hover:underline cursor-pointer">Show all</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {madeForYou.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 p-4 rounded-lg hover:bg-white/10 transition cursor-pointer group"
              >
                <div className="relative mb-4 aspect-square rounded-md bg-gradient-to-br from-purple-600 to-blue-600 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl">🎧</span>
                  </div>
                  <button className="absolute bottom-2 right-2 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:scale-105 translate-y-2 group-hover:translate-y-0">
                    <Play className="w-5 h-5 text-black fill-black" />
                  </button>
                </div>
                <h3 className="font-semibold truncate">{item.name}</h3>
                <p className="text-sm text-spotify-gray line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recently Played Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold hover:underline cursor-pointer">Recently Played</h2>
            <span className="text-sm text-spotify-gray hover:underline cursor-pointer">Show all</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {recentlyPlayed.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 p-4 rounded-lg hover:bg-white/10 transition cursor-pointer group"
              >
                <div className={`relative mb-4 aspect-square rounded-md bg-gradient-to-br ${item.color} to-spotify-dark overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                  <button className="absolute bottom-2 right-2 w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-xl hover:scale-105 translate-y-2 group-hover:translate-y-0">
                    <Play className="w-5 h-5 text-black fill-black" />
                  </button>
                </div>
                <h3 className="font-semibold truncate">{item.name}</h3>
                <p className="text-sm text-spotify-gray truncate">Playlist</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default MainContent
