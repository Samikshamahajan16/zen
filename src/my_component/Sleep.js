import './Sleep.css';
import React, { useState } from 'react';

export default function Sleep() {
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
    <div className="sleep-container">
      
      <div className="sleep-top-section">
        <div className="sleep-info">
          <h1>Sleep Stories, Sleep Meditations, Music, and Soundscapes</h1>
          <p>
            Fall asleep easily and naturally with our Sleep Stories, sleep meditations,
            exclusive sleep music, and sleep sounds. With hundreds of titles to choose from,
            you'll be drifting off to dreamland in no time. Just press play and drift away.
          </p>
        </div>
        <div className="sleep-image">
          <img src="/pic/sleeping_cat.jpg" alt="Relaxing Sleep" />
        </div>
      </div>

      <div className="button-group">
        <button
          className="sleep-button"
          onClick={() => handleButtonClick('sleep-stories','/audio/Bedtime stories.m4a')}
        >
          Sleep Stories
        </button>
        <button
          className="sleep-button"
          onClick={() => handleButtonClick('sleep-meditations', '/audio/sleep_meditations.mp3')}
        >
          Sleep Meditations
        </button>
        <button
          className="sleep-button"
          onClick={() => handleButtonClick('music', '/audio/music.mp3')}
        >
          Music
        </button>
        <button
          className="sleep-button"
          onClick={() => handleButtonClick('soundscapes','/audio/Soundscape.m4a')}
        >
          Soundscapes
        </button>
      </div>

      <div className="content-section">
        {selectedContent === 'sleep-stories' && (
          <div className="content">
            <h3>Sleep Stories</h3>
            <p>Bedtime stories for grownups. Sleep Stories will guide you off to sleep quickly and naturally.</p>
          </div>
        )}
        {selectedContent === 'sleep-meditations' && (
          <div className="content">
            <h3>Sleep Meditations</h3>
            <p>
              A bit of guidance to help you drift off. Calm's Sleep Meditations work with mindfulness tools and themes,
              like body scans, gratitude, and progressive muscle relaxation.
            </p>
          </div>
        )}
        {selectedContent === 'music' && (
          <div className="content">
            <h3>Music</h3>
            <p>
              Soothing melodies designed for sleep. Calm Music puts relaxation at your fingertips. Explore a universe of
              soothing sounds and genres.
            </p>
          </div>
        )}
        {selectedContent === 'soundscapes' && (
          <div className="content">
            <h3>Soundscapes</h3>
            <p>Immerse yourself in tranquil nature sounds to help you drift off peacefully.</p>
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

      {/* Collapsible Q&A Section */}
      <div className="qna-section">
        <h3>Questions & Answers</h3>
        <div className="question" onClick={() => toggleQuestion(1)}>
          <p><strong>Q:</strong> What are Sleep Stories?</p>
          {expandedQuestion === 1 && (
            <p className="answer">
              <strong>A:</strong> Sleep Stories are soothing bedtime tales designed to help adults relax and fall asleep.
            </p>
          )}
        </div>
        <div className="question" onClick={() => toggleQuestion(2)}>
          <p><strong>Q:</strong> How do sleep meditations work?</p>
          {expandedQuestion === 2 && (
            <p className="answer">
              <strong>A:</strong> Sleep meditations use relaxation techniques like body scans and mindfulness to ease your mind before sleep.
            </p>
          )}
        </div>
        <div className="question" onClick={() => toggleQuestion(3)}>
          <p><strong>Q:</strong> What is the best way to use soundscapes?</p>
          {expandedQuestion === 3 && (
            <p className="answer">
              <strong>A:</strong> Play soundscapes in the background as you prepare for bed to create a calming environment.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
