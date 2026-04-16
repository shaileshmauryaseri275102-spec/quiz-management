const Category = require('../models/Category');
const Question = require('../models/Question');
const User = require('../models/User');
const Attempt = require('../models/Attempt');

// Categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    await Question.deleteMany({ categoryId: req.params.id });
    res.json({ message: 'Category removed' });
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

// Questions
exports.getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({ categoryId: req.params.categoryId });
    res.json(questions);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.createQuestion = async (req, res) => {
  try {
    const question = await Question.create({
      categoryId: req.params.categoryId,
      ...req.body
    });
    res.status(201).json(question);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.deleteQuestion = async (req, res) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: 'Question removed' });
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

// Users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'student' }).select('-password');
    res.json(users);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Attempt.deleteMany({ userId: req.params.id });
    res.json({ message: 'User removed' });
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

// Attempts
exports.getAttempts = async (req, res) => {
  try {
    const attempts = await Attempt.find().populate('userId', 'name email').populate('categoryId', 'title');
    res.json(attempts);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};
