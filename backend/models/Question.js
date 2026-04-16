const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true } // Index of the correct option
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);
