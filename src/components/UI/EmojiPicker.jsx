import React from 'react';
import './EmojiPicker.css';

const EmojiPicker = ({ emojis, selectedEmoji, onSelect }) => {
  return (
    <div className="emoji-picker">
      {emojis.map((emojiObj) => (
        <div
          key={emojiObj.value}
          className={`emoji-option ${selectedEmoji === emojiObj.emoji ? 'selected' : ''}`}
          onClick={() => onSelect(emojiObj.emoji)}
        >
          <div className="emoji">{emojiObj.emoji}</div>
          <div className="emoji-label">{emojiObj.label}</div>
        </div>
      ))}
    </div>
  );
};

export default EmojiPicker;