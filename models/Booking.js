const mongoose = require('mongoose');
const BookingSchema = new mongoose.Schema({
  userId:     { type: String, required: true },
  movieId:    { type: String, required: true },
  movieTitle: String,
  timing:     String,
  seatNumber: { type: Number, required: true },
  seatLabel:  String,
  price:      { type: Number, default: 220 },
  venue:      { type: String, default: 'PVR Cinemas' },
  status:     { type: String, default: 'BOOKED' },
  bookedAt:   { type: Date, default: Date.now }
});
module.exports = mongoose.model('Booking', BookingSchema);