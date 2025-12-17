import axios from 'axios';
import cors from 'cors';
import express from 'express';

const app = express();

// Allow frontend to call backend
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('Backend is running');
});

// Fetch events from Google Calendar
app.post('/events', async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: 'Token missing' });

  try {
    const response = await axios.get(
      'https://www.googleapis.com/calendar/v3/calendars/primary/events',
      { headers: { Authorization: `Bearer ${token}` } }
    );
    res.json(response.data.items);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to fetch calendar events' });
  }
});

// Create event in Google Calendar
app.post('/create-event', async (req, res) => {
  const { token, title, date } = req.body;

  try {
    const event = { summary: title, start: { date }, end: { date } };

    await axios.post(
      'https://www.googleapis.com/calendar/v3/calendars/primary/events',
      event,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    res.json({ success: true });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'Event creation failed' });
  }
});

// Start server
app.listen(5000, () => console.log('Server running on http://localhost:5000'));
