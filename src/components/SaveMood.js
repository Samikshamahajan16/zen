import React, { useState } from 'react';

const SaveMood = () => {
    const [moodScore, setMoodScore] = useState('');
    const [moodDate, setMoodDate] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = { mood_score: moodScore, mood_date: moodDate };

        try {
            const response = await fetch('http://localhost:5001/save-mood', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setMessage('Mood data saved successfully!');
            } else {
                setMessage('Failed to save mood data.');
            }
        } catch (error) {
            console.error('Error:', error);
            setMessage('An error occurred.');
        }
    };

    return (
        <div>
            <h2>Save Mood</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Mood Score:
                    <input
                        type="number"
                        value={moodScore}
                        onChange={(e) => setMoodScore(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Mood Date:
                    <input
                        type="date"
                        value={moodDate}
                        onChange={(e) => setMoodDate(e.target.value)}
                        required
                    />
                </label>
                <button type="submit">Save Mood</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
};

export default SaveMood;
