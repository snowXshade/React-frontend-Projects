import React from 'react'

const Sidebar = () => {
  return (
    <div>

      {/* LEFT SIDEBAR */}
      <aside className="sidebar">

        <h2 className="logo">
          <span>●</span> Spotify
        </h2>

        <nav className="navigation">
          <a className="active" href="#home">⌂ Home</a>
          <a href="#search">⌕ Search</a>
          <a href="#library">▣ Your Library</a>
        </nav>

        <div className="sidebar-divider"></div>

        <div className="sidebar-playlists">
          <h4>PLAYLISTS</h4>
          <a href="#library">Your Library</a>
          <a href="#create">Create Playlist</a>
          <a href="#liked">Liked Songs</a>
          <a href="#later">Listen Later</a>
          <a href="#podcasts">Podcasts</a>
        </div>

      </aside>
    </div>
  )
}

export default Sidebar
