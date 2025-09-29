import React, { useState, useEffect, useRef } from 'react';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import MoodChart from '../../components/Charts/Moodchart';
import StatsCard from '../../components/UI/StatsCard';
import './Analytics.css';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7days');
  const [moodData, setMoodData] = useState([]);
  const [stats, setStats] = useState({
    totalEntries: 0,
    avgMood: 0,
    positiveDays: 0,
    consistencyScore: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalyticsData();
  }, [timeRange]);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      
      // For demo purposes - mock data
      const mockData = generateMockData(timeRange);
      setMoodData(mockData);
      
      // Calculate statistics
      const totalEntries = mockData.length;
      const avgMood = totalEntries > 0 
        ? mockData.reduce((sum, entry) => sum + entry.mood, 0) / totalEntries 
        : 0;
      
      const positiveDays = mockData.filter(entry => entry.mood >= 4).length;
      const consistencyScore = calculateConsistencyScore(mockData);
      
      setStats({
        totalEntries,
        avgMood: avgMood.toFixed(1),
        positiveDays,
        consistencyScore: consistencyScore.toFixed(0)
      });
      
    } catch (error) {
      console.error('Error fetching analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockData = (range) => {
    const data = [];
    const now = new Date();
    let days = 7;
    
    if (range === '30days') days = 30;
    if (range === '90days') days = 90;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      // Generate realistic mood data with some patterns
      let mood;
      const dayOfWeek = date.getDay();
      
      // Weekends tend to be better
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        mood = 3.5 + Math.random() * 1.5; // 3.5-5.0
      } else {
        mood = 2.5 + Math.random() * 2.0; // 2.5-4.5
      }
      
      data.push({
        date: date.toISOString().split('T')[0],
        mood: Number(mood.toFixed(1)),
        timestamp: date
      });
    }
    
    return data;
  };

  const calculateConsistencyScore = (data) => {
    if (data.length < 2) return 100;
    
    const moods = data.map(entry => entry.mood);
    const avgMood = moods.reduce((a, b) => a + b) / moods.length;
    const variance = moods.reduce((sum, mood) => sum + Math.pow(mood - avgMood, 2), 0) / moods.length;
    
    // Convert variance to a consistency score (0-100)
    // Lower variance = higher consistency
    const maxVariance = 2.0; // Assuming mood scale 1-5
    const consistency = Math.max(0, 100 - (variance / maxVariance) * 100);
    
    return consistency;
  };

  const getMoodTrend = () => {
    if (moodData.length < 2) return 'stable';
    
    const firstWeek = moodData.slice(0, 7).reduce((sum, entry) => sum + entry.mood, 0) / 7;
    const lastWeek = moodData.slice(-7).reduce((sum, entry) => sum + entry.mood, 0) / 7;
    
    if (lastWeek > firstWeek + 0.5) return 'improving';
    if (lastWeek < firstWeek - 0.5) return 'declining';
    return 'stable';
  };

  const trend = getMoodTrend();
  const trendIcon = trend === 'improving' ? '📈' : trend === 'declining' ? '📉' : '↔️';
  const trendColor = trend === 'improving' ? 'var(--success)' : trend === 'declining' ? 'var(--danger)' : 'var(--warning)';

  if (loading) {
    return (
      <div className="analytics-loading">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading analytics...</span>
        </div>
        <p>Loading your mood analytics...</p>
      </div>
    );
  }

  return (
    <div className="analytics-page">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="analytics-header d-flex justify-content-between align-items-center mb-4">
              <div>
                <h1>Mood Analytics</h1>
                <p className="text-muted">Track your emotional patterns and trends</p>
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
            <StatsCard 
              title="Total Entries" 
              value={stats.totalEntries} 
              icon="fas fa-calendar-check" 
              color="#6c63ff" 
            />
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <StatsCard 
              title="Avg Mood" 
              value={stats.avgMood} 
              icon="fas fa-smile" 
              color="#28a745" 
            />
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <StatsCard 
              title="Positive Days" 
              value={stats.positiveDays} 
              icon="fas fa-sun" 
              color="#ffc107" 
            />
          </div>
          <div className="col-md-3 col-sm-6 mb-3">
            <StatsCard 
              title="Consistency" 
              value={`${stats.consistencyScore}%`} 
              icon="fas fa-chart-line" 
              color="#17a2b8" 
            />
          </div>
        </div>

        {/* Trend Indicator */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="trend-indicator card">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <span className="trend-emoji me-3" style={{ fontSize: '2rem' }}>
                    {trendIcon}
                  </span>
                  <div>
                    <h5 className="card-title mb-1">Mood Trend</h5>
                    <p className="card-text mb-0">
                      Your mood is <span style={{ color: trendColor, fontWeight: 'bold' }}>{trend}</span> over the selected period
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="row">
          <div className="col-lg-8 mb-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Mood Trends Over Time</h5>
                <MoodChart data={moodData} timeRange={timeRange} />
              </div>
            </div>
          </div>
          
          <div className="col-lg-4 mb-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Mood Distribution</h5>
                <div className="mood-distribution">
                  {[5, 4, 3, 2, 1].map((moodLevel) => {
                    const count = moodData.filter(entry => Math.round(entry.mood) === moodLevel).length;
                    const percentage = moodData.length > 0 ? (count / moodData.length) * 100 : 0;
                    const emojis = ['', '😢', '😔', '😐', '🙂', '😄'];
                    
                    return (
                      <div key={moodLevel} className="mood-distribution-item mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="mood-emoji">{emojis[moodLevel]}</span>
                          <span className="mood-percentage">{percentage.toFixed(0)}%</span>
                        </div>
                        <div className="progress" style={{ height: '8px' }}>
                          <div 
                            className="progress-bar" 
                            role="progressbar" 
                            style={{ width: `${percentage}%` }}
                            aria-valuenow={percentage} 
                            aria-valuemin="0" 
                            aria-valuemax="100"
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">AI-Powered Insights</h5>
                <div className="insights-content">
                  <div className="insight-item">
                    <i className="fas fa-lightbulb text-warning me-2"></i>
                    <span>
                      {trend === 'improving' 
                        ? "Your mood has been improving recently. Keep up whatever positive habits you've developed!"
                        : trend === 'declining'
                        ? "We've noticed a slight decline in your mood. Consider reaching out to friends or trying relaxation techniques."
                        : "Your mood has been relatively stable. Consistency is key to emotional wellbeing!"
                      }
                    </span>
                  </div>
                  
                  {stats.avgMood > 4 && (
                    <div className="insight-item mt-2">
                      <i className="fas fa-star text-success me-2"></i>
                      <span>You've been experiencing mostly positive moods lately. Great job maintaining your emotional health!</span>
                    </div>
                  )}
                  
                  {stats.consistencyScore > 75 && (
                    <div className="insight-item mt-2">
                      <i className="fas fa-chart-line text-info me-2"></i>
                      <span>Your mood consistency is excellent. This stability often correlates with good stress management.</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;