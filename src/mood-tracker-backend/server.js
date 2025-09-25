const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const moodRoutes = require('./routes/mood');
const authRoutes = require('./routes/auth'); // Import the signup/auth routes

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(bodyParser.json());

// Routes
app.use('/api/mood', moodRoutes);
app.use('/api/auth', authRoutes); // Add the signup/auth routes

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
