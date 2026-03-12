const mongoose = require('mongoose');
const S = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, default: 'Untitled', trim: true },
  traits: { type: Object, required: false },
  svg: { type: String, required: false },
  imageUrl: { type: String, required: false },
  tags: { type: [String], default: [] }
}, { timestamps: true });
module.exports = mongoose.model('Design', S);
