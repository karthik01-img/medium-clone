// src/Profile.jsx
import React from 'react'
import Sidebar from './Sidebar'
import "./Profile.css";

const Profile = () => {

  // try reading user from localStorage (same key used in login)
  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : null;

  return (
    <div className="profile-page page-with-sidebar">

      <div className="profile-layout">
        <aside className="profile-sidebar"><Sidebar/></aside>

        <main className="profile-main">
          <div className="profile-card">
            <div className="profile-avatar">
              {user?.avatar ? <img src={user.avatar} alt="avatar" /> : <div className="avatar-placeholder">{user ? user.name[0] : "U"}</div>}
            </div>
            <div className="profile-info">
              <h2 className="profile-name">{user?.name || "Guest User"}</h2>
              <p className="profile-email">{user?.email || "Not signed in"}</p>
              <p className="profile-meta">Joined: {user?.createdAt ? new Date(+user.createdAt).toLocaleDateString() : "—" }</p>
              <div className="profile-stats">
                <div className="pstat">
                  <strong>0</strong>
                  <span>Blogs</span>
                </div>
                <div className="pstat">
                  <strong>0</strong>
                  <span>Bookmarks</span>
                </div>
                <div className="pstat">
                  <strong>0</strong>
                  <span>Followers</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Profile;
