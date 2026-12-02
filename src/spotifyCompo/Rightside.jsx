import React from 'react'

const friends = [
  { name: "Alicia", activity: "Listening to Ocean Eyes", avatar: "A", color: "#e87959" },
  { name: "Noah", activity: "Liked Synchronicity", avatar: "N", color: "#16a879" },
  { name: "Sophia", activity: "Following Mood Booster", avatar: "S", color: "#7888ef" },
];

const recentSongs = [
  { title: "Night Lights", artist: "Ambient", icon: "🌌" },
  { title: "Afterglow", artist: "Electronic", icon: "🌅" },
  { title: "River Song", artist: "Indie", icon: "🌊" },
];

const Rightside = () => {
  return (
    <div>
            {/* RIGHT ACTIVITY PANEL */}
      <aside className="right-panel">

        <section className="activity-section">

          <div className="right-heading">
            <h2>Friend activity</h2>
            <span>VIEW ALL</span>
          </div>

          {friends.map((friend, index) => (
            <div className="friend-card" key={index}>

              <div
                className="friend-avatar"
                style={{ backgroundColor: friend.color }}
              >
                {friend.avatar}
              </div>

              <div>
                <h4>{friend.name}</h4>
                <p>{friend.activity}</p>
              </div>

            </div>
          ))}

        </section>

        <section className="recent-section">

          <div className="right-heading">
            <h2>Recently played</h2>
            <span>MORE</span>
          </div>

          {recentSongs.map((song, index) => (
            <div className="recent-card" key={index}>

              <div className={`recent-cover recent-${index}`}>
                {song.icon}
              </div>

              <div>
                <h4>{song.title}</h4>
                <p>{song.artist}</p>
              </div>

            </div>
          ))}

        </section>

      </aside>
    </div>
  )
}

export default Rightside
