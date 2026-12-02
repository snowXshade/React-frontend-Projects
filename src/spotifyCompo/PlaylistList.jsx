
import React, { useState } from 'react';
import "../pages/spotify.css"

const shortcuts = [
  { title: 'Liked Songs', color: '#5038a0' },
  { title: 'Daily Mix 1', color: '#e13300' },
  { title: 'Mood Booster', color: '#148a08' },
  { title: 'Discover Weekly', color: '#8d67ab' },
  { title: 'Chill', color: '#1e3264' },
  { title: 'Summer', color: '#ba5d07' },
];

const playlists = [
  { title: 'Focus Flow', description: 'Music to help you concentrate',image: "https://freetouse.com/music" },
  { title: 'Night Drive', description: 'Songs for late-night drives', image:"https://chatgpt.com/s/i_6b0c407737b08191ad8bb41ea697d49e" },
  { title: 'Top 50 - Global', description: 'The biggest songs right now',image:"https://chatgpt.com/s/i_6b0c40d264348191aa827c43e1d42f5e" },
  { title: 'RapCaviar', description: 'Hip-hop hits and new releases',image: "https://chatgpt.com/s/i_6b0c409c51988191a0f6542cdb54a053" },
  { title: 'Peaceful Piano', description: 'Relax and unwind with piano', image:"https://chatgpt.com/s/i_6b0c407737b08191ad8bb41ea697d49e" },
];

const PlaylistList = () => {
  const [search, setSearch] = useState('');

  const filteredPlaylists = playlists.filter((playlist) =>
    playlist.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="playlist-content">
      <section className="shortcuts">
        {shortcuts.map((item) => (
  <div className="shortcut-card" key={item.title}>
    {item.image && (
      <img src={item.image} alt="" />
    )}
    <h3>{item.title}</h3>
  </div>
))}
      </section>

      <section className="playlist-section">
        <div className="playlist-heading">
          <h2>Made For You</h2>

          <input
            type="text"
            placeholder="Search playlists..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

       <div className="playlist-grid">
  {filteredPlaylists.length > 0 ? (
    filteredPlaylists.map((playlist) => (
      <div className="playlist-card" key={playlist.title}>
        {playlist.image && (
          <img src={playlist.image} alt={playlist.title} />
        )}

        <h3>{playlist.title}</h3>
        <p>{playlist.description}</p>

        <button
          className="card-play-button"
          aria-label={`Play ${playlist.title}`}
        >
          ▶
        </button>
      </div>
    ))
  ) : (
    <p>No playlists found.</p>
  )}
</div>
      </section>
    </div>
  );
};

export default PlaylistList;