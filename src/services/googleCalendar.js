import axios from 'axios';

const BASE_URL = 'http://192.168.29.103:5000'; // replace with your IP

export const fetchEvents = async (token) => {
  const res = await axios.post(`${BASE_URL}/events`, { token });
  return res.data;
};

export const createEvent = async (token, title, date) => {
  await axios.post(`${BASE_URL}/create-event`, { token, title, date });
};
