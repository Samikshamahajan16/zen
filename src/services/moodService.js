import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001'; // Backend URL

// Save mood data
export const saveMood = async (moodData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/save-mood`, moodData);
        return response.data;
    } catch (error) {
        console.error('Error saving mood data:', error);
        throw error;
    }
};

// Get mood data
export const getMoodData = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/get-mood-data`);
        return response.data;
    } catch (error) {
        console.error('Error fetching mood data:', error);
        throw error;
    }
};
