import './Stress.css';
import React, { useState } from 'react';

export default function Stress() {
  const [selectedContent, setSelectedContent] = useState('');
  const [audioSrc, setAudioSrc] = useState('');
  const [expandedQuestion, setExpandedQuestion] = useState(null); 

  const handleButtonClick = (content, audioFile) => {
    setSelectedContent(content);
    setAudioSrc(audioFile || ''); 
  };

  const toggleQuestion = (index) => {
    setExpandedQuestion((prev) => (prev === index ? null : index));
  };

  return (
    <div className="stress-container">
      
      <div className="stress-top-section">
        <div className="stress-info">
          <h1>Anxiety and stress relief whenever you need it</h1>
          <p>
            Learn how to calm anxiety and find the tools for in-the-moment stress relief.
            Our clinical experts and meditation teachers are here with a wide range of stress relief programs,
            meditations for anxiety, and guided content to help you soothe anxiety and feel better.
          </p>
        </div>
        <div className="stress-image">
          <img src="/pic/stress_calm.webp" alt="Relaxing stress" />
        </div>
      </div>

      
      <div className="button-group">
        <button
          className="stress-button"
          onClick={() => handleButtonClick('practice-tools', '/audio/Soundscape.m4a')}
        >
          Practice Tools
        </button>
        <button
          className="stress-button"
          onClick={() => handleButtonClick('quick-relief', '/audio/quick_relief.mp3')}
        >
          Quick Relief
        </button>
        <button
          className="stress-button"
          onClick={() => handleButtonClick('music', 'public/audio/Soundscape.m4a')}
        >
          Music
        </button>
        <button
          className="stress-button"
          onClick={() => handleButtonClick('breath-exercise')}
        >
          Breath Exercise
        </button>
      </div>

      
      <div className="content-section">
        {selectedContent === 'practice-tools' && (
          <div className="content">
            <h3>Practice Tools</h3>
            <p>Get in-the-moment relief</p>
          </div>
        )}
        {selectedContent === 'quick-relief' && (
          <div className="content">
            <h3>Quick Relief</h3>
            <p>
            Feel better in just a few minutes
            Sometimes you just need a quick dose of Calmness. 
            Choose from a range of tools to manage everyday stressors,
             including breathing exercises and mindfulness practices.
            </p>
          </div>
        )}
        {selectedContent === 'music' && (
          <div className="content">
            <h3>Music</h3>
            <p>
              Soothing melodies designed for stress relief. Calm Music puts relaxation at your fingertips. Explore a
              universe of soothing sounds and genres.
            </p>
          </div>
        )}
        {selectedContent === 'breath-exercise' && (
          <div className="content">
            <h3>Breath Exercise</h3>
            <p>Connect with the calming power of the breath</p>
            <div className="video-container">
              <video
                src="/videos/breath_exercise1.mp4"
                controls
                autoPlay
                loop
                className="exercise-video"
              ></video>
            </div>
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
          <p><strong>Q:</strong> What is the best way to manage stress quickly?</p>
          {expandedQuestion === 1 && (
            <p className="answer">
              <strong>A:</strong> Quick meditations and breathing exercises are proven techniques to manage stress effectively.
            </p>
          )}
        </div>
        <div className="question" onClick={() => toggleQuestion(2)}>
          <p><strong>Q:</strong> Can listening to music help with stress?</p>
          {expandedQuestion === 2 && (
            <p className="answer">
              <strong>A:</strong> Yes, calming music can relax your mind and reduce stress levels.
            </p>
          )}
        </div>
        <div className="question" onClick={() => toggleQuestion(3)}>
          <p><strong>Q:</strong> How often should I practice mindfulness to reduce anxiety?</p>
          {expandedQuestion === 3 && (
            <p className="answer">
              <strong>A:</strong> Daily mindfulness practices, even for a few minutes, can significantly improve mental well-being over time.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
