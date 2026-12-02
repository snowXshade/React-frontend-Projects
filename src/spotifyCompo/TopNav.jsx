
import React from 'react';

const TopNav = () => {
  return (
    <header className="topbar">

      <div className="history-buttons">
        <button>‹</button>
        <button>›</button>
      </div>

      <div className="topbar-actions">
        <button className="upgrade-btn">
          UPGRADE
        </button>

        <button className="profile-btn">
          R
        </button>
      </div>

    </header>
  );
};

export default TopNav;
