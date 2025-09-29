// pages/Dashboard/Dashboard.js
import React, { useState, useEffect } from 'react';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import MoodChart from '../../components/Charts/Moodchart';
import RecentEntries from '../../components/RecentEntries/RecentEntries';
import StatsCard from '../../components/UI/StatsCard';
import './Dashboard.css';

const Dashboard = () => {
  const [recentMoods, setRecentMoods] = useState([]);
  const [stats, setStats] = useState({
    totalEntries: 0,
    avgMood: 0,
    positiveDays: 0
  });

  useEffect(() => {
    fetchRecentMoods();
    fetchStats();
  }, []);

  const fetchRecentMoods = async () => {
    try {
      const q = query(
        collection(db, 'moodEntries'),
        orderBy('timestamp', 'desc'),
        limit(5)
      );
      const querySnapshot = await getDocs(q);
      const moods = [];
      querySnapshot.forEach((doc) => {
        moods.push({ id: doc.id, ...doc.data() });
      });
      setRecentMoods(moods);
    } catch (error) {
      console.error('Error fetching recent moods:', error);
    }
  };

  const fetchStats = async () => {
    // This would be replaced with actual data fetching
    setStats({
      totalEntries: 42,
      avgMood: 3.8,
      positiveDays: 28
    });
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <StatsCard 
          title="Total Entries" 
          value={stats.totalEntries} 
          icon="fas fa-calendar-check" 
          color="#6c63ff" 
        />
        <StatsCard 
          title="Average Mood" 
          value={stats.avgMood} 
          icon="fas fa-smile" 
          color="#28a745" 
        />
        <StatsCard 
          title="Positive Days" 
          value={stats.positiveDays} 
          icon="fas fa-sun" 
          color="#ffc107" 
        />
      </div>
      
      <div className="dashboard-content">
        <div className="chart-section">
          <h2>Mood Trends</h2>
          <MoodChart />
        </div>
        
        <div className="recent-section">
          <h2>Recent Entries</h2>
          <RecentEntries entries={recentMoods} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;