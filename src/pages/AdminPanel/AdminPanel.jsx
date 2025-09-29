
import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy, limit, where } from 'firebase/firestore';
import { db } from '../../firebase/config';
import './AdminPanel.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [moodEntries, setMoodEntries] = useState([]);
  const [prompts, setPrompts] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEntries: 0,
    avgMood: 0,
    activeToday: 0
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7days');

  useEffect(() => {
    fetchAdminData();
  }, [timeRange]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      
      // Mock data for demonstration
      const mockUsers = generateMockUsers();
      const mockEntries = generateMockEntries();
      const mockPrompts = generateMockPrompts();
      
      setUsers(mockUsers);
      setMoodEntries(mockEntries);
      setPrompts(mockPrompts);
      
      // Calculate statistics
      const totalUsers = mockUsers.length;
      const totalEntries = mockEntries.length;
      const avgMood = totalEntries > 0 
        ? mockEntries.reduce((sum, entry) => sum + entry.mood, 0) / totalEntries 
        : 0;
      
      const activeToday = mockUsers.filter(user => user.lastActive === new Date().toDateString()).length;
      
      setStats({
        totalUsers,
        totalEntries,
        avgMood: avgMood.toFixed(2),
        activeToday
      });
      
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockUsers = () => {
    return [
      { id: 1, email: 'user1@example.com', name: 'John Doe', joinDate: '2024-01-15', lastActive: new Date().toDateString(), status: 'active' },
      { id: 2, email: 'user2@example.com', name: 'Jane Smith', joinDate: '2024-02-10', lastActive: new Date().toDateString(), status: 'active' },
      { id: 3, email: 'user3@example.com', name: 'Bob Johnson', joinDate: '2024-01-20', lastActive: '2024-03-20', status: 'inactive' },
      { id: 4, email: 'user4@example.com', name: 'Alice Brown', joinDate: '2024-03-01', lastActive: new Date().toDateString(), status: 'active' },
      { id: 5, email: 'user5@example.com', name: 'Charlie Wilson', joinDate: '2024-02-15', lastActive: '2024-03-18', status: 'inactive' }
    ];
  };

  const generateMockEntries = () => {
    const entries = [];
    for (let i = 0; i < 50; i++) {
      entries.push({
        id: i + 1,
        userId: Math.floor(Math.random() * 5) + 1,
        mood: Math.floor(Math.random() * 5) + 1,
        text: `Journal entry ${i + 1} about daily feelings and experiences.`,
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        sentiment: (Math.random() * 2 - 1).toFixed(2)
      });
    }
    return entries.sort((a, b) => b.timestamp - a.timestamp);
  };

  const generateMockPrompts = () => {
    return [
      { id: 1, text: 'What made you smile today?', usageCount: 24, status: 'active' },
      { id: 2, text: 'Describe a challenge you faced', usageCount: 18, status: 'active' },
      { id: 3, text: 'What are you grateful for?', usageCount: 32, status: 'active' },
      { id: 4, text: 'How did you practice self-care?', usageCount: 15, status: 'inactive' },
      { id: 5, text: 'What emotions dominated your day?', usageCount: 27, status: 'active' }
    ];
  };

  const getMoodDistribution = () => {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    moodEntries.forEach(entry => {
      distribution[entry.mood] = (distribution[entry.mood] || 0) + 1;
    });
    return distribution;
  };

  const moodDistribution = getMoodDistribution();

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading admin data...</span>
        </div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="admin-header d-flex justify-content-between align-items-center mb-4">
              <div>
                <h1>Admin Dashboard</h1>
                <p className="text-muted">Manage users, content, and platform analytics</p>
              </div>
              
              <div className="time-range-selector">
                <select 
                  value={timeRange} 
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="form-select"
                >
                  <option value="7days">Last 7 Days</option>
                  <option value="30days">Last 30 Days</option>
                  <option value="90days">Last 90 Days</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="row mb-4">
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="stats-card">
              <div className="stats-icon" style={{ backgroundColor: '#6c63ff' }}>
                <i className="fas fa-users"></i>
              </div>
              <div className="stats-content">
                <h3>Total Users</h3>
                <p>{stats.totalUsers}</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="stats-card">
              <div className="stats-icon" style={{ backgroundColor: '#28a745' }}>
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stats-content">
                <h3>Total Entries</h3>
                <p>{stats.totalEntries}</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="stats-card">
              <div className="stats-icon" style={{ backgroundColor: '#ffc107' }}>
                <i className="fas fa-smile"></i>
              </div>
              <div className="stats-content">
                <h3>Avg Mood</h3>
                <p>{stats.avgMood}</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 col-sm-6 mb-3">
            <div className="stats-card">
              <div className="stats-icon" style={{ backgroundColor: '#17a2b8' }}>
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="stats-content">
                <h3>Active Today</h3>
                <p>{stats.activeToday}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="row mb-4">
          <div className="col-12">
            <ul className="nav nav-tabs">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  <i className="fas fa-chart-pie me-2"></i>
                  Overview
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
                  onClick={() => setActiveTab('users')}
                >
                  <i className="fas fa-users me-2"></i>
                  Users
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'content' ? 'active' : ''}`}
                  onClick={() => setActiveTab('content')}
                >
                  <i className="fas fa-file-alt me-2"></i>
                  Content
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'prompts' ? 'active' : ''}`}
                  onClick={() => setActiveTab('prompts')}
                >
                  <i className="fas fa-comment me-2"></i>
                  Prompts
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Tab Content */}
        <div className="row">
          <div className="col-12">
            <div className="tab-content">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="tab-pane fade show active">
                  <div className="row">
                    <div className="col-lg-6 mb-4">
                      <div className="card">
                        <div className="card-body">
                          <h5 className="card-title">Mood Distribution</h5>
                          <div className="mood-distribution-chart">
                            {[5, 4, 3, 2, 1].map((mood) => (
                              <div key={mood} className="distribution-item mb-2">
                                <div className="d-flex justify-content-between align-items-center">
                                  <span className="mood-label">
                                    {['', '😢 Sad', '😔 Down', '😐 Neutral', '🙂 Good', '😄 Great'][mood]}
                                  </span>
                                  <span className="mood-count">{moodDistribution[mood] || 0}</span>
                                </div>
                                <div className="progress" style={{ height: '10px' }}>
                                  <div 
                                    className="progress-bar" 
                                    role="progressbar" 
                                    style={{ 
                                      width: `${((moodDistribution[mood] || 0) / stats.totalEntries) * 100}%`,
                                      backgroundColor: ['', '#dc3545', '#ffc107', '#17a2b8', '#28a745', '#6c63ff'][mood]
                                    }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-lg-6 mb-4">
                      <div className="card">
                        <div className="card-body">
                          <h5 className="card-title">Recent Activity</h5>
                          <div className="recent-activity">
                            {moodEntries.slice(0, 5).map((entry) => (
                              <div key={entry.id} className="activity-item">
                                <div className="d-flex justify-content-between">
                                  <span>User {entry.userId} logged mood</span>
                                  <span className="text-muted">
                                    {new Date(entry.timestamp).toLocaleDateString()}
                                  </span>
                                </div>
                                <small className="text-muted">Mood: {entry.mood}/5</small>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Users Tab */}
              {activeTab === 'users' && (
                <div className="tab-pane fade show active">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">User Management</h5>
                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Name</th>
                              <th>Email</th>
                              <th>Join Date</th>
                              <th>Last Active</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {users.map((user) => (
                              <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.joinDate}</td>
                                <td>{user.lastActive}</td>
                                <td>
                                  <span className={`badge ${user.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                                    {user.status}
                                  </span>
                                </td>
                                <td>
                                  <button className="btn btn-sm btn-outline-primary me-2">
                                    <i className="fas fa-edit"></i>
                                  </button>
                                  <button className="btn btn-sm btn-outline-danger">
                                    <i className="fas fa-ban"></i>
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Content Tab */}
              {activeTab === 'content' && (
                <div className="tab-pane fade show active">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">Mood Entries</h5>
                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>User ID</th>
                              <th>Mood</th>
                              <th>Entry Preview</th>
                              <th>Sentiment</th>
                              <th>Date</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {moodEntries.slice(0, 10).map((entry) => (
                              <tr key={entry.id}>
                                <td>User {entry.userId}</td>
                                <td>
                                  <span className="badge bg-primary">
                                    {entry.mood}/5
                                  </span>
                                </td>
                                <td>
                                  <small className="text-truncate" style={{ maxWidth: '200px' }}>
                                    {entry.text}
                                  </small>
                                </td>
                                <td>
                                  <span className={`badge ${
                                    entry.sentiment > 0.3 ? 'bg-success' : 
                                    entry.sentiment < -0.3 ? 'bg-danger' : 'bg-warning'
                                  }`}>
                                    {entry.sentiment}
                                  </span>
                                </td>
                                <td>{new Date(entry.timestamp).toLocaleDateString()}</td>
                                <td>
                                  <button className="btn btn-sm btn-outline-info">
                                    <i className="fas fa-eye"></i>
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Prompts Tab */}
              {activeTab === 'prompts' && (
                <div className="tab-pane fade show active">
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title mb-0">Prompt Management</h5>
                        <button className="btn btn-primary">
                          <i className="fas fa-plus me-2"></i>
                          Add New Prompt
                        </button>
                      </div>
                      
                      <div className="table-responsive">
                        <table className="table table-hover">
                          <thead>
                            <tr>
                              <th>Prompt Text</th>
                              <th>Usage Count</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {prompts.map((prompt) => (
                              <tr key={prompt.id}>
                                <td>{prompt.text}</td>
                                <td>{prompt.usageCount}</td>
                                <td>
                                  <span className={`badge ${prompt.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                                    {prompt.status}
                                  </span>
                                </td>
                                <td>
                                  <button className="btn btn-sm btn-outline-primary me-2">
                                    <i className="fas fa-edit"></i>
                                  </button>
                                  <button className="btn btn-sm btn-outline-danger">
                                    <i className="fas fa-trash"></i>
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;