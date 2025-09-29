import React, { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../../firebase/config';
import EmojiPicker from '../../components/UI/EmojiPicker';
import SentimentAnalysis from '../../components/SentimentAnalysis/SentimentAnalysis';
import './MoodLogger.css';

const MoodLogger = () => {
  const [selectedEmoji, setSelectedEmoji] = useState('');
  const [journalText, setJournalText] = useState('');
  const [sentimentScore, setSentimentScore] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const emojis = [
    { emoji: '😢', label: 'Sad', value: 1 },
    { emoji: '😔', label: 'Down', value: 2 },
    { emoji: '😐', label: 'Neutral', value: 3 },
    { emoji: '🙂', label: 'Good', value: 4 },
    { emoji: '😄', label: 'Great', value: 5 }
  ];

  const handleEmojiSelect = (emoji) => {
    setSelectedEmoji(emoji);
  };

  const handleTextChange = (e) => {
    setJournalText(e.target.value);
  };

  const analyzeSentiment = async () => {
    // This would call your Spring Boot backend which interfaces with OpenAI API
    try {
      // For demo purposes, we'll simulate an API call
      // In production, this would be: await fetch('/api/analyze-sentiment', {...})
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock sentiment analysis based on text content
      let score = 0.5; // Neutral by default
      
      if (journalText.toLowerCase().includes('happy') || 
          journalText.toLowerCase().includes('good') || 
          journalText.toLowerCase().includes('great') ||
          journalText.toLowerCase().includes('excellent') ||
          journalText.toLowerCase().includes('awesome')) {
        score = 0.8; // Positive
      } else if (journalText.toLowerCase().includes('sad') || 
                journalText.toLowerCase().includes('bad') || 
                journalText.toLowerCase().includes('terrible') ||
                journalText.toLowerCase().includes('awful') ||
                journalText.toLowerCase().includes('horrible')) {
        score = 0.2; // Negative
      }
      
      setSentimentScore(score);
      setMessage('Sentiment analyzed successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
      setMessage('Error analyzing sentiment. Please try again.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedEmoji) {
      setMessage('Please select a mood emoji');
      return;
    }
    
    setIsSubmitting(true);
    setMessage('');
    
    try {
      // Find the emoji value from the emojis array
      const emojiValue = emojis.find(e => e.emoji === selectedEmoji)?.value || 3;
      
      // For demo purposes - in real app, you would save to Firebase
      console.log('Saving mood entry:', {
        emoji: selectedEmoji,
        emojiValue: emojiValue,
        text: journalText,
        sentiment: sentimentScore,
        timestamp: new Date()
      });
      
      // Uncomment this when your Firebase is properly set up:
      /*
      await addDoc(collection(db, 'moodEntries'), {
        emoji: selectedEmoji,
        emojiValue: emojiValue,
        text: journalText,
        sentiment: sentimentScore,
        timestamp: new Date(),
        userId: 'demo-user-id' // In real app, use actual user ID from auth
      });
      */
      
      setMessage('Mood logged successfully!');
      setSelectedEmoji('');
      setJournalText('');
      setSentimentScore(null);
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error adding mood entry:', error);
      setMessage('Error logging mood. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mood-logger">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="mood-logger-header text-center mb-4">
              <h1>Log Your Mood</h1>
              <p className="text-muted">Track your emotions and reflect on your day</p>
            </div>
            
            <form onSubmit={handleSubmit} className="mood-form">
              <div className="emoji-section card mb-4">
                <div className="card-body">
                  <h3 className="card-title">How are you feeling today?</h3>
                  <EmojiPicker 
                    emojis={emojis} 
                    selectedEmoji={selectedEmoji} 
                    onSelect={handleEmojiSelect} 
                  />
                </div>
              </div>
              
              <div className="journal-section card mb-4">
                <div className="card-body">
                  <h3 className="card-title">Journal your thoughts (optional)</h3>
                  <textarea 
                    value={journalText}
                    onChange={handleTextChange}
                    placeholder="Write about your day, feelings, or anything on your mind..."
                    rows="5"
                    className="form-control"
                  />
                  
                  <div className="d-flex mt-3">
                    <button 
                      type="button" 
                      onClick={analyzeSentiment}
                      className="btn btn-info me-2"
                      disabled={!journalText.trim()}
                    >
                      <i className="fas fa-analytics me-2"></i>
                      Analyze Sentiment
                    </button>
                    
                    {sentimentScore !== null && (
                      <SentimentAnalysis score={sentimentScore} />
                    )}
                  </div>
                </div>
              </div>
              
              <button 
                type="submit" 
                disabled={!selectedEmoji || isSubmitting}
                className="btn btn-primary btn-lg w-100"
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Logging...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save me-2"></i>
                    Log Mood
                  </>
                )}
              </button>
              
              {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} mt-3`}>
                  {message}
                </div>
              )}
            </form>
            
            <div className="mt-4 p-3 bg-light rounded">
              <h4>About Mood Tracking</h4>
              <p className="mb-0">
                Regularly logging your mood helps you identify patterns, understand your emotions better, 
                and track your mental wellbeing over time. Your entries are private and secure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoodLogger;