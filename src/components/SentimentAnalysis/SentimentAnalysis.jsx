import React from 'react';
import './SentimentAnalysis.css';

const SentimentAnalysis = ({ score }) => {
  const getSentimentLabel = () => {
    if (score >= 0.7) return 'Very Positive';
    if (score >= 0.3) return 'Positive';
    if (score >= -0.3) return 'Neutral';
    if (score >= -0.7) return 'Negative';
    return 'Very Negative';
  };

  const getSentimentColor = () => {
    if (score >= 0.7) return '#28a745';
    if (score >= 0.3) return '#8fd19e';
    if (score >= -0.3) return '#ffc107';
    if (score >= -0.7) return '#ff8a8a';
    return '#dc3545';
  };

  const getScorePercentage = () => {
    return Math.round((score + 1) * 50);
  };

  return (
    <div className="sentiment-analysis">
      <h4>Sentiment Analysis</h4>
      <div className="sentiment-result">
        <div className="sentiment-label">{getSentimentLabel()}</div>
        <div className="sentiment-bar">
          <div 
            className="sentiment-fill" 
            style={{
              width: `${getScorePercentage()}%`,
              backgroundColor: getSentimentColor()
            }}
          ></div>
        </div>
        <div className="sentiment-score">Score: {score.toFixed(2)}</div>
      </div>
    </div>
  );
};

export default SentimentAnalysis;