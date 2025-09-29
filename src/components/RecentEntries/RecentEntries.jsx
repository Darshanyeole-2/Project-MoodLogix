import React from 'react';
import './RecentEntries.css';

const RecentEntries = ({ entries }) => {
  const getMoodLabel = (value) => {
    const moods = ['', 'Sad', 'Down', 'Neutral', 'Good', 'Great'];
    return moods[value] || 'Unknown';
  };

  const getMoodEmoji = (value) => {
    const emojis = ['', '😢', '😔', '😐', '🙂', '😄'];
    return emojis[value] || '❓';
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="recent-entries">
      {entries.length === 0 ? (
        <p className="no-entries">No mood entries yet. Start logging your mood!</p>
      ) : (
        <ul className="entries-list">
          {entries.map((entry) => (
            <li key={entry.id} className="entry-item">
              <div className="entry-emoji">
                {getMoodEmoji(entry.emoji?.value || entry.emoji)}
              </div>
              <div className="entry-details">
                <div className="entry-mood">{getMoodLabel(entry.emoji?.value || entry.emoji)}</div>
                <div className="entry-date">{formatDate(entry.timestamp)}</div>
                {entry.text && (
                  <div className="entry-text">{entry.text}</div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentEntries;