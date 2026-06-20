const mongoose = require('mongoose');
const MovieSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  location: { type: String, required: true },
  date:     { type: String, required: true },
  timings:  [String],
  genre:    { type: String, default: 'Drama' },
  language: { type: String, default: 'Hindi' },
  duration: { type: String, default: '2h 30m' },
  rating:   { type: String, default: 'U/A' }
});
module.exports = mongoose.model('Movie', MovieSchema);