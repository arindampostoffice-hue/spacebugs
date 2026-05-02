import React from 'react';
import { TrendingUp, Users, CheckCircle, Clock, MoreHorizontal } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { title: 'Total Projects', value: '12', icon: <TrendingUp size={24} />, color: 'var(--accent-primary)', change: '+2 this month' },
    { title: 'Active Members', value: '24', icon: <Users size={24} />, color: 'var(--accent-info)', change: 'Online now: 8' },
    { title: 'Completed Tasks', value: '148', icon: <CheckCircle size={24} />, color: 'var(--accent-success)', change: '+12 this week' },
    { title: 'Pending Reviews', value: '7', icon: <Clock size={24} />, color: 'var(--accent-warning)', change: 'Needs attention' },
  ];

  const recentActivity = [
    { id: 1, user: 'Sarah J.', action: 'completed task', target: 'Homepage Redesign', time: '2 hours ago' },
    { id: 2, user: 'Mike T.', action: 'commented on', target: 'API Integration', time: '4 hours ago' },
    { id: 3, user: 'Alex M.', action: 'created project', target: 'Mobile App V2', time: 'Yesterday' },
    { id: 4, user: 'System', action: 'deployed', target: 'Production v1.4.2', time: 'Yesterday' },
  ];

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1 className="h1">Welcome back, Alex</h1>
          <p className="text-muted">Here's what's happening with your team today.</p>
        </div>
        <button className="btn btn-primary">
          <span>+ New Project</span>
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card card card-hover">
            <div className="stat-header">
              <div className="stat-icon-wrapper" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                {stat.icon}
              </div>
              <button className="btn-icon"><MoreHorizontal size={18} /></button>
            </div>
            <div className="stat-body">
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-title">{stat.title}</p>
            </div>
            <div className="stat-footer">
              <span className="text-xs text-muted">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content-grid">
        <div className="card project-overview">
          <div className="card-header flex justify-between items-center">
            <h2 className="h3">Project Overview</h2>
            <button className="btn btn-secondary text-sm">View All</button>
          </div>
          <div className="project-chart-placeholder">
            {/* A simple placeholder for a chart */}
            <div className="chart-bars">
              <div className="bar" style={{ height: '40%' }}></div>
              <div className="bar" style={{ height: '70%' }}></div>
              <div className="bar" style={{ height: '50%' }}></div>
              <div className="bar" style={{ height: '90%' }}></div>
              <div className="bar" style={{ height: '60%' }}></div>
              <div className="bar" style={{ height: '80%' }}></div>
              <div className="bar primary" style={{ height: '100%' }}></div>
            </div>
            <div className="chart-labels">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </div>

        <div className="card recent-activity">
          <div className="card-header">
            <h2 className="h3">Recent Activity</h2>
          </div>
          <div className="activity-list">
            {recentActivity.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p className="text-sm">
                    <span className="font-medium text-primary">{activity.user}</span>{' '}
                    <span className="text-muted">{activity.action}</span>{' '}
                    <span className="font-medium">{activity.target}</span>
                  </p>
                  <span className="text-xs text-muted">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
