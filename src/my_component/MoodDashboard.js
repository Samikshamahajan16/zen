import React from 'react';
import { Line } from 'react-chartjs-2';

function MoodDashboard({ data }) {
  const chartData = {
    labels: data.map((entry) => entry.date),
    datasets: [
      {
        label: 'Mood Score',
        data: data.map((entry) => entry.mood),
        borderColor: 'rgba(75,192,192,1)',
        fill: false,
      },
    ],
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Mood Trends</h2>
      <Line data={chartData} />
    </div>
  );
}

export default MoodDashboard;
