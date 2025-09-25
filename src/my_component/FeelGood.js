
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FeelGood.css';

export default function FeelGood() {
  const navigate = useNavigate();

  return (
    <div className="feel-good-container">
      <h1 className="page-heading">FEEL GOOD</h1>
      <div className="button-group">
      <button className="feel-good-button" onClick={() => navigate('/sleep')}>
          <img src="/pic/sleeping.png" alt="Sleep Icon" />
           SLEEP
        </button>

      
        <button className="feel-good-button" onClick={() => navigate('/stress')}>
          <img src="/pic/anxiety.png" alt="Stress Icon" />
          STRESS AND ANXIETY
        </button>

       
        <button className="feel-good-button" onClick={() => navigate('/meditation')}>
          <img src="/pic/meditation.png" alt="Meditation Icon" />
          MEDITATION
        </button>
      </div>
    </div>
  );
}
