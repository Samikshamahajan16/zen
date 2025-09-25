import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import './Moodtracker.css';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Moodtracker() {
   
  const [questions] = useState([
    { id: 1, question: "How happy do you feel today?", options: [1, 2, 3, 4, 5] },
    { id: 2, question: "How positive is your outlook for today?", options: [1, 2, 3, 4, 5] },
    { id: 3, question: "How content are you with your day so far?", options: [1, 2, 3, 4, 5] },
    { id: 4, question: "How joyful are you feeling today?", options: [1, 2, 3, 4, 5] },
    { id: 5, question: "How grateful do you feel today?", options: [1, 2, 3, 4, 5] },
    { id: 6, question: "How enthusiastic are you about your activities today?", options: [1, 2, 3, 4, 5] },
    { id: 7, question: "How excited do you feel about your future?", options: [1, 2, 3, 4, 5] },
    { id: 8, question: "How inspired are you feeling today?", options: [1, 2, 3, 4, 5] },
    { id: 9, question: "How much joy are you finding in the little things today?", options: [1, 2, 3, 4, 5] },
    { id: 10, question: "How much energy do you feel you have today?", options: [1, 2, 3, 4, 5] },
  ]);

  const [responses, setResponses] = useState({});
  const [showGraph, setShowGraph] = useState(false);

  const handleResponseChange = (id, value) => {
    setResponses({ ...responses, [id]: value });
  };

  const handleSubmit = () => {
    if (Object.keys(responses).length !== questions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }
    setShowGraph(true);
  };

  const combinedScore =
    Object.values(responses).reduce((acc, val) => acc + val, 0) /  questions.length;

  const chartData = {
    labels: ['Overall Mood Score'],
    datasets: [
      {
        label: 'Mood Detector',
        data: [combinedScore],
        backgroundColor: combinedScore > 3 ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)',
        borderColor: combinedScore > 3 ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Mood Tracking Results',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        title: {
          display: true,
          text: 'Mood Score',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Mood Detector',
        },
      },
    },
  };

  return (
    <div className="moodtracker-container">
      <h1 className="moodtracker-header">Mood Detector</h1>
     <h3>1-bad ,5-best</h3>
      {!showGraph ? (
        <div>
          {questions.map((q) => (
            <div className="question" key={q.id}>
              <h4>{q.question}</h4>
              {q.options.map((opt) => (
                <div className="option" key={`${q.id}-${opt}`}>
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value={opt}
                    onChange={() => handleResponseChange(q.id, opt)}
                  />
                  <label>{opt}</label>
                </div>
              ))}
            </div>
          ))}
          <button onClick={handleSubmit} className="submit-btn">
            Submit
          </button>
        </div>
      ) : (
        <div className="chart-container">
          <h3>Your Overall Mood Score</h3>
          <Bar data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
}
