
import React, { useState } from 'react';
import "../spotifyCompo/playlist.css";

const shortcuts = [
  { title: 'Liked Songs', emoji: '💜', color: 'linear-gradient(135deg, #5936a8, #a45bc2)' },
  { title: 'Daily Mix 1', emoji: '🎧', color: 'linear-gradient(135deg, #d94b32, #f28b55)' },
  { title: 'Mood Booster', emoji: '☀️', color: 'linear-gradient(135deg, #167c52, #63b76c)' },
  { title: 'Discover Weekly', emoji: '🔮', color: 'linear-gradient(135deg, #7251a1, #b28bd2)' },
  { title: 'Chill', emoji: '🌙', color: 'linear-gradient(135deg, #263d70, #5377a8)' },
  { title: 'Summer', emoji: '🌴', color: 'linear-gradient(135deg, #b66b24, #e5a44c)' },
];

const playlists = [
  {
    title: 'Focus Flow',
    description: 'Stay focused and productive',
    emoji: '🧠',
    color: 'linear-gradient(145deg, #173c62, #3286a8)'
  },
  {
    title: 'Night Drive',
    description: 'Sounds for midnight rides',
    emoji: '🌃',
    color: 'linear-gradient(145deg, #302052, #7954a5)'
  },
  {
    title: 'Top 50 - Global',
    description: 'The world’s biggest hits',
    emoji: '🌍',
    color: 'linear-gradient(145deg, #783b3b, #cf6860)'
  },
  {
    title: 'RapCaviar',
    description: 'Your daily dose of hip-hop',
    emoji: '🎤',
    color: 'linear-gradient(145deg, #78421f, #c17b36)'
  },
  {
    title: 'Peaceful Piano',
    description: 'Relax with beautiful melodies',
    emoji: '🎹',
    color: 'linear-gradient(145deg, #245c56, #55a69a)'
  },
];

const PlaylistList = () => {
  const [search, setSearch] = useState('');

  const filteredPlaylists = playlists.filter((playlist) =>
    playlist.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="playlist-content">

      <h1 className="greeting">Good evening</h1>

      {/* SHORTCUTS */}
      <section className="shortcuts">
        {shortcuts.map((item) => (
          <div
            className="shortcut-card"
            key={item.title}
            style={{ background: item.color }}
          >
            <span className="shortcut-emoji">{item.emoji}</span>
            <h3>{item.title}</h3>
          </div>
        ))}
      </section>

      {/* MADE FOR YOU */}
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
              <div
                className="playlist-card"
                key={playlist.title}
                style={{ background: playlist.color }}
              >
                <span className="playlist-emoji">
                  {playlist.emoji}
                </span>

                <div className="playlist-info">
                  <h3>{playlist.title}</h3>
                  <p>{playlist.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No playlists found.</p>
          )}
        </div>

      </section>
    </div>
  );
};

export default PlaylistList;
