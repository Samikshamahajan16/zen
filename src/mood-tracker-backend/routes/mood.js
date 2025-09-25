const express = require('express');
const db = require('../models/db');
const router = express.Router();

// POST: Save mood data
router.post('/save', (req, res) => {
    const { mood_score, mood_date } = req.body;
    const query = 'INSERT INTO mood_data (mood_score, mood_date) VALUES (?, ?)';

    db.query(query, [mood_score, mood_date], (err) => {
        if (err) {
            console.error('Error saving mood data:', err.message);
            return res.status(500).json({ error: 'Failed to save mood data.' });
        }
        res.status(200).json({ message: 'Mood data saved successfully!' });
    });
});

// GET: Fetch all mood data
router.get('/', (req, res) => {
    const query = 'SELECT * FROM mood_data';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching mood data:', err.message);
            return res.status(500).json({ error: 'Failed to fetch mood data.' });
        }
        res.status(200).json(results);
    });
});

module.exports = router;
