const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Assessment = require('../models/Assessment');

// Admin middleware (quick)
async function isAdmin(req, res, next) {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);
    if(!user || user.role !== 'admin') return res.status(403).json({ msg: 'Admin only' });
    next();
  } catch (e) {
    res.status(500).send('Server error');
  }
}

// get all users
router.get('/users', auth, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash');
    res.json({ users });
  } catch (e) {
    res.status(500).send('Server error');
  }
});

// get all assessments
router.get('/assessments', auth, isAdmin, async (req, res) => {
  try {
    const assessments = await Assessment.find().populate('user','name mobile farmType').sort({ createdAt:-1 });
    res.json({ assessments });
  } catch (e) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
