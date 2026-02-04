const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Assessment = require('../models/Assessment');
const Guideline = require('../models/Guideline');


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
// ADD guideline
router.post('/add-guideline', auth, isAdmin, async (req, res) => {
  const { title, description } = req.body;
  const guideline = new Guideline({ title, description });
  await guideline.save();
  res.json({ msg: 'Guideline added' });
});

// DELETE guideline
router.delete('/delete-guideline/:id', auth, isAdmin, async (req, res) => {
  await Guideline.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Guideline deleted' });
});


module.exports = router;
