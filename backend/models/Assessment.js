const mongoose = require('mongoose');
const AssessmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: { type: Object, required: true }, // store key:value yes/no
  score: { type: Number, required: true },
  risk: { type: String, required: true }, // Low / Moderate / High
  recommendations: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Assessment', AssessmentSchema);
