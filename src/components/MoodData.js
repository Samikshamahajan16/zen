import React, { useEffect, useState } from 'react';

const MoodData = () => {
    const [moodData, setMoodData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('http://localhost:5001/get-mood-data');
                const data = await response.json();
                setMoodData(data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <h2>Mood Data</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Mood Score</th>
                        <th>Mood Date</th>
                    </tr>
                </thead>
                <tbody>
                    {moodData.map((entry) => (
                        <tr key={entry.id}>
                            <td>{entry.id}</td>
                            <td>{entry.mood_score}</td>
                            <td>{entry.mood_date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MoodData;
