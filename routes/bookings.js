const router = require('express').Router();
const Booking = require('../models/Booking');

router.post('/book', async (req, res) => {
  try {
    const { userId, movieId, seatNumber, movieTitle, timing, seatLabel, price, venue } = req.body;
    const existing = await Booking.findOne({ movieId, seatNumber, status: 'BOOKED' });
    if (existing) return res.status(400).json({ message: 'Seat already booked' });
    const booking = await new Booking({ userId, movieId, seatNumber, movieTitle, timing, seatLabel, price, venue }).save();
    res.json({ bookingId: booking._id, booking });
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.get('/history/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).sort({ bookedAt: -1 });
    res.json(bookings);
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.post('/cancel/:id', async (req, res) => {
  try {
    await Booking.findByIdAndUpdate(req.params.id, { status: 'CANCELLED' });
    res.json({ message: 'Cancelled' });
  } catch { res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;