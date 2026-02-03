const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const JWT_SECRET = process.env.JWT_SECRET || 'secret_mini_project_123';

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, mobile, location, farmType, password } = req.body;
    if(!name || !mobile || !farmType || !password) return res.status(400).json({ msg: 'Please provide required fields' });

    let user = await User.findOne({ mobile });
    if(user) return res.status(400).json({ msg: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    user = new User({ name, mobile, location, farmType, passwordHash });
    await user.save();

    const payload = { user: { id: user._id, role: user.role } };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: user._id, name: user.name, mobile: user.mobile, farmType: user.farmType, role: user.role } });
  } catch (e) {
    console.error(e);
    res.status(500).send('Server error');
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { mobile, password } = req.body;
    if(!mobile || !password) return res.status(400).json({ msg: 'Please provide mobile and password' });

    const user = await User.findOne({ mobile });
    if(!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if(!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const payload = { user: { id: user._id, role: user.role } };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: user._id, name: user.name, mobile: user.mobile, farmType: user.farmType, role: user.role } });
  } catch (e) {
    console.error(e);
    res.status(500).send('Server error');
  }
});

module.exports = router;
