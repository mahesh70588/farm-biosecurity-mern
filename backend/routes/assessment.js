const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Assessment = require('../models/Assessment');
const User = require('../models/User');
const Guideline = require('../models/Guideline');


// Helper: compute score & risk & recommendations
function analyzeAnswers(answersObj) {
  // answersObj keys -> questionX: 'yes' or 'no'
  const keys = Object.keys(answersObj);
  const yesCount = keys.reduce((acc,k) => acc + (String(answersObj[k]).toLowerCase() === 'yes' ? 1 : 0), 0);
  const total = keys.length;
  const score = Math.round((yesCount/total)*100);
  let risk = 'High';
  if(score >= 75) risk = 'Low';
  else if(score >= 40) risk = 'Moderate';
  else risk = 'High';

  // simple recommendations
  const recommendations = [];
  if(score < 75) {
    recommendations.push('Improve visitor restrictions and disinfection routines.');
  }
  if(score < 50) {
    recommendations.push('Separate sick animals immediately and consult a vet.');
  }
  if(score < 30) {
    recommendations.push('Review supply chain sources and quarantine new animals.');
  }
  return { score, risk, recommendations };
}

// submit assessment
router.post('/submit', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { answers } = req.body;
    if(!answers) return res.status(400).json({ msg: 'Answers required' });

    const analysis = analyzeAnswers(answers);
    const assessment = new Assessment({
      user: userId,
      answers,
      score: analysis.score,
      risk: analysis.risk,
      recommendations: analysis.recommendations
    });
    await assessment.save();

    res.json({ assessment });
  } catch (e) {
    console.error(e);
    res.status(500).send('Server error');
  }
});

// get latest assessment for logged in user
router.get('/latest', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const assessment = await Assessment.findOne({ user: userId }).sort({ createdAt: -1 });
    res.json({ assessment });
  } catch (e) {
    console.error(e);
    res.status(500).send('Server error');
  }
});
router.get('/guidelines', async (req, res) => {
  const guidelines = await Guideline.find().sort({ createdAt: -1 });
  res.json({ guidelines });
});


module.exports = router;
