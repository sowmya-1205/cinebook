const router = require('express').Router();
const Movie = require('../models/Movie');
const Booking = require('../models/Booking');

router.get('/search', async (req, res) => {
  try {
    const { location, date } = req.query;
    const movies = await Movie.find({ location: new RegExp(location, 'i'), date });
    res.json(movies);
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.get('/seats/:movieId', async (req, res) => {
  try {
    const bookings = await Booking.find({ movieId: req.params.movieId, status: 'BOOKED' });
    res.json({ bookedSeats: bookings.map(b => b.seatNumber) });
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.get('/recommend/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).distinct('movieId');
    const movies = await Movie.find({ _id: { $in: bookings } });
    res.json(movies);
  } catch { res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;