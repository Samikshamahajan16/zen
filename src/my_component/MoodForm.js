import React, { useState } from 'react';

function MoodForm({ onSubmit }) {
  const [mood, setMood] = useState(5);
  const [activity, setActivity] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ mood, activity, notes });
    setMood(5);
    setActivity('');
    setNotes('');
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Log Your Mood</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="mood" className="block text-lg font-medium">
            Mood (1-10):
          </label>
          <input
            type="range"
            id="mood"
            min="1"
            max="10"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full"
          />
          <p>Mood Score: {mood}</p>
        </div>

        <div>
          <label htmlFor="activity" className="block text-lg font-medium">
            Activity:
          </label>
          <select
            id="activity"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className="w-full border rounded"
          >
            <option value="">Select an activity</option>
            <option value="Work">Work</option>
            <option value="Exercise">Exercise</option>
            <option value="Relaxing">Relaxing</option>
          </select>
        </div>

        <div>
          <label htmlFor="notes" className="block text-lg font-medium">
            Notes:
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Save Mood
        </button>
      </form>
    </div>
  );
}

export default MoodForm;
