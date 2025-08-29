import React from "react";
import { useAuth } from "../context/AuthContext";
import Menu from "./Menu";

const TopBar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  
  const handleLogout = () => {
    if (logout) {
      logout();
    }
  };

  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">{100.2} </p>
          <p className="percent"> </p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">{100.2}</p>
          <p className="percent"></p>
        </div>
      </div>

      <div className="user-info">
        {isAuthenticated && user && (
          <div className="user-details">
            <span className="username">Welcome, {user.username || 'User'}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        )}
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;
