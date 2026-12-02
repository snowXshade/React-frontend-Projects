import React, {useState} from 'react'
import "./spotify.css"
import Sidebar from '../spotifyCompo/Sidebar';
import Rightside from '../spotifyCompo/Rightside';
import TopNav from "../spotifyCompo/TopNav";
import PlaylistList from '../spotifyCompo/PlaylistList';


const Spotify = () => {

  return (
    <>
     <div className="app">

        <Sidebar/>

      {/* CENTER MAIN CONTENT */}
      <main className="main-content" id="home">

       <TopNav/>

        <section className="welcome-section">
          <h1>Good evening</h1>
        </section>

<PlaylistList/>

      </main>

<Rightside/>

      {/* BOTTOM MUSIC PLAYER */}
      <footer className="player-bar">

        <div className="now-playing">
          <div className="song-cover">🎧</div>

          <div>
            <h4>Young Blood</h4>
            <p>Vuce</p>
          </div>
        </div>

        <div className="player-center">

          <div className="player-controls">
            <button>🔀</button>
            <button>⏮</button>
            <button className="play-button">▶</button>
            <button>⏭</button>
            <button>↻</button>
          </div>

          <div className="progress-container">
            <span>1:41</span>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
            <span>3:12</span>
          </div>

        </div>

        <div className="player-volume">
          <span>🔊</span>
          <div className="volume-bar">
            <div></div>
          </div>
        </div>

      </footer>
      </div>
    </>
  )
}

export default Spotify
