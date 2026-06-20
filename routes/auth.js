const router = require('express').Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'All fields required' });
    if (await User.findOne({ username })) return res.status(400).json({ message: 'Username already exists' });
    const hashed = await bcrypt.hash(password, 10);
    await new User({ username, password: hashed }).save();
    res.json({ message: 'Registered successfully' });
  } catch { res.status(500).json({ message: 'Server error' }); }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (!await bcrypt.compare(password, user.password)) return res.status(400).json({ message: 'Wrong password' });
    res.json({ userId: user._id, username: user.username });
  } catch { res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;