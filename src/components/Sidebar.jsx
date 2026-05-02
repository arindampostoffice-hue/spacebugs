import React from 'react';
import { Home, LayoutDashboard, CheckSquare, MessageSquare, Users, Settings, LogOut, Hexagon } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'tasks', label: 'Tasks', icon: <CheckSquare size={20} /> },
    { id: 'messages', label: 'Messages', icon: <MessageSquare size={20} /> },
    { id: 'team', label: 'Team', icon: <Users size={20} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Hexagon className="logo-icon" size={28} />
        <span className="logo-text">SpaceBugs</span>
      </div>

      <div className="sidebar-nav">
        <div className="nav-group">
          <span className="nav-group-title">MAIN MENU</span>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <button 
                  className={`nav-item ${currentView === item.id ? 'active' : ''}`}
                  onClick={() => setCurrentView(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sidebar-footer">
        <ul>
          <li>
            <button className="nav-item">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </li>
          <li>
            <button className="nav-item logout">
              <LogOut size={20} />
              <span>Log out</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
