// Run once: node seed.js
const mongoose = require('mongoose');
const Movie = require('./models/Movie');

mongoose.connect('mongodb://127.0.0.1:27017/movieDB').then(async () => {
  const today = new Date().toISOString().split('T')[0];
  await Movie.deleteMany({});
  await Movie.insertMany([
    { title: 'Kalki 2898 AD',  location: 'Hyderabad', date: today, timings: ['10:00 AM','01:30 PM','07:00 PM'], genre: 'Action / Sci-Fi', language: 'Telugu', duration: '3h 1m',  rating: 'U/A' },
    { title: 'Fighter',        location: 'Hyderabad', date: today, timings: ['11:00 AM','04:15 PM'],             genre: 'Action / Drama', language: 'Hindi',  duration: '2h 26m', rating: 'U/A' },
    { title: 'Pushpa 2',       location: 'Hyderabad', date: today, timings: ['09:30 AM','02:00 PM','06:30 PM'], genre: 'Action',         language: 'Telugu', duration: '3h 20m', rating: 'A'   },
    { title: 'Stree 2',        location: 'Mumbai',    date: today, timings: ['12:00 PM','03:30 PM','08:00 PM'], genre: 'Comedy / Horror', language: 'Hindi', duration: '2h 25m', rating: 'U/A' },
    { title: 'Animal',         location: 'Mumbai',    date: today, timings: ['10:30 AM','05:00 PM'],             genre: 'Action / Drama', language: 'Hindi',  duration: '3h 21m', rating: 'A'   },
    { title: 'Devara',         location: 'Chennai',   date: today, timings: ['11:30 AM','03:00 PM','07:30 PM'], genre: 'Action',         language: 'Telugu', duration: '2h 56m', rating: 'U/A' }
  ]);
  console.log('Movies seeded!');
  process.exit(0);
});