import React from 'react';
import './Home.css';

export default function Home() {
    return (
        <div className="home-container">
            <div className="welcome-section">
                <h1>Welcome to Zen</h1>
                <p>Your journey to a calm mind and balanced emotions begins here.Detect your mood, reduce stress, and explore activities designed to help you feel better.</p>
                <button className="primary-button" onClick={() => window.location.href='/Moodtracker'}>Start Detecting</button>
                <button className="secondary-button" onClick={() => window.location.href='/FeelGood'}>Explore Activities</button>
            
            </div>
            <div className="feature-section">
                <h2>Features</h2>
                <ul>
                    <li>Mood Detecting</li>
                    <li>Stress Management Activities</li>
                    <li>Calming Music & Guided Meditations</li>
                    <li>Progress Insights and Tips</li>
                </ul>
            </div>
        </div>
    )
}
