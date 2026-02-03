const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  location: { type: String },
  farmType: { type: String, enum: ['Pig','Poultry'], required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['farmer','admin'], default: 'farmer' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', UserSchema);
