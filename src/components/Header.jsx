import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass">
      <div className="header-search">
        <Search className="search-icon" size={18} />
        <input 
          type="text" 
          placeholder="Search for tasks, messages, or people..." 
          className="search-input"
        />
      </div>

      <div className="header-actions">
        <button className="btn-icon header-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            <User size={18} />
          </div>
          <div className="user-info">
            <span className="user-name">Alex M.</span>
            <span className="user-role">Product Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
