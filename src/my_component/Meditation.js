import './Meditation.css';
import React, { useState } from 'react';

export default function Meditation() {
  const [selectedContent, setSelectedContent] = useState('');
  const [audioSrc, setAudioSrc] = useState('');
  const [expandedQuestion, setExpandedQuestion] = useState(null); 

  const handleButtonClick = (content, audioFile) => {
    setSelectedContent(content);
    setAudioSrc(audioFile);
  };

  const toggleQuestion = (index) => {
    setExpandedQuestion((prev) => (prev === index ? null : index));
  };

  return (
    <div className="meditation-container">
      <div className="meditation-top-section">
        <div className="meditation-info">
          <h1>
            Mindfulness, meditation, and guided programs to build healthy habits that will last a lifetime
          </h1>
          <p>
            You're in the right place. 
            Calm puts the tools to achieve mindfulness in your back pocket with guided meditations, 
            soothing music, and daily guided programs designed to fit into your lifestyle in practical ways.
          </p>
        </div>
        <div className="meditation-image">
          <img src="/pic/meditation_girl.jpg" alt="Relaxing meditation" />
        </div>
      </div>

      <div className="button-group">
        <button
          className="meditation-button"
          onClick={() => handleButtonClick('practice-tools','/audio/white_noise.m4a')}
        >
          For Beginners
        </button>
        <button
          className="meditation-button"
          onClick={() => handleButtonClick('quick-relief', '/audio/daily_mindfulness.mp3')}
        >
          Daily Mindfulness
        </button>
        <button
          className="meditation-button"
          onClick={() => handleButtonClick('music', '/audio/daily_wisdom.mp3')}
        >
          Daily Wisdom
        </button>
        <button
          className="meditation-button"
          onClick={() => handleButtonClick('breath-exercise', '/audio/quick_meditation.mp3')}
        >
          Quick Meditation
        </button>
      </div>

      <div className="content-section">
        {selectedContent === 'practice-tools' && (
          <div className="content">
            <h3>For Beginners</h3>
            <p>
              We make it easy to take the first step.
              Meditation can be daunting, so we've demystified it. 
              Our beginner programs help you learn the foundations,
              build on your successes, and integrate mindfulness into your day-to-day life.
            </p>
          </div>
        )}
        {selectedContent === 'quick-relief' && (
          <div className="content">
            <h3>Daily Mindfulness</h3>
            <p>
              Make mindfulness a daily habit.
              Build healthy habits that will last a lifetime.
              Our daily programs are designed to fit into your lifestyle in practical ways, 
              giving your day a dose of mindfulness, wisdom, and encouragement.
            </p>
          </div>
        )}
        {selectedContent === 'music' && (
          <div className="content">
            <h3>Daily Wisdom</h3>
            <p>Become the person you want to be.</p>
          </div>
        )}
        {selectedContent === 'breath-exercise' && (
          <div className="content">
            <h3>Quick Meditation</h3>
            <p>
              Learn mindfulness 2 minutes at a time.
              Zen's Quick Meditations are the easiest way to get started. 
              These guided sessions are as short as 1 to 2 minutes, 
              and you can choose from a variety of voices and techniques.
            </p>
          </div>
        )}
      </div>

      {audioSrc && (
        <div className="audio-player">
          <audio controls autoPlay>
            <source src={audioSrc} type="audio/mp3" />
            Your browser does not support the audio element.
          </audio>
        </div>
      )}

     
      <div className="qna-section">
        <h3>Questions & Answers</h3>
        <div className="question" onClick={() => toggleQuestion(1)}>
          <p><strong>Q:</strong> What is meditation for beginners?</p>
          {expandedQuestion === 1 && (
            <p className="answer">
              <strong>A:</strong> Meditation for beginners focuses on foundational techniques, helping you develop consistency in mindfulness practice.
            </p>
          )}
        </div>
        <div className="question" onClick={() => toggleQuestion(2)}>
          <p><strong>Q:</strong> How does daily mindfulness help?</p>
          {expandedQuestion === 2 && (
            <p className="answer">
              <strong>A:</strong> Daily mindfulness builds resilience, reduces stress, and helps you stay present and focused.
            </p>
          )}
        </div>
        <div className="question" onClick={() => toggleQuestion(3)}>
          <p><strong>Q:</strong> What is the benefit of quick meditation?</p>
          {expandedQuestion === 3 && (
            <p className="answer">
              <strong>A:</strong> Quick meditation offers a convenient way to reset your mind, even in the busiest schedules.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
