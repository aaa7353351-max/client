import React, { memo } from "react";

const Header = memo(({ userid, onLogout, onMyPosts, onAllPosts }) => {
  return (
    <header className="header">
      <div className="logo">
        <img src="./logo.jpg" alt="x logo" className="logo-img" />
        <h1 className="logo-name">X</h1>
        {userid && (
          <nav>
            <button onClick={onAllPosts}>All posts</button>
            <button onClick={onMyPosts}>My posts</button>
            <button className="menu-item" onClick={onLogout}>
              logout
            </button>
          </nav>
        )}
      </div>
    </header>
  );
});

export default Header;
