const Category = require('../models/Category');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.getQuestions = async (req, res) => {
  try {
    // Excluding correct answer for students
    const questions = await Question.find({ categoryId: req.params.categoryId }).select('-correctAnswer');
    res.json(questions);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.submitAttempt = async (req, res) => {
  try {
    const { categoryId, answers } = req.body;
    // answers should be [{ questionId, selectedOption }]
    
    // Fetch all questions for category to calculate score
    const questions = await Question.find({ categoryId });
    
    let score = 0;
    const procAnswers = answers.map(ans => {
      const q = questions.find(q => q._id.toString() === ans.questionId);
      let isCorrect = false;
      
      if (q && ans.selectedOption !== -1) {
        if (q.correctAnswer === ans.selectedOption) {
          isCorrect = true;
          score += 1; // +1 for correct
        } else {
          score -= 0.5; // -0.5 for incorrect
        }
      }
      
      return {
        questionId: ans.questionId,
        selectedOption: ans.selectedOption,
        isCorrect
      };
    });

    const attempt = await Attempt.create({
      userId: req.user._id,
      categoryId,
      score,
      totalQuestions: answers.length,
      answers: procAnswers
    });

    res.status(201).json(attempt);
  } catch (err) { res.status(500).json({ message: 'Server Error', error: err.message }); }
};

exports.getHistory = async (req, res) => {
  try {
    const attempts = await Attempt.find({ userId: req.user._id }).populate('categoryId', 'title');
    res.json(attempts);
  } catch (err) { res.status(500).json({ message: 'Server Error' }); }
};

exports.updateProfile = async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    user.name = req.body.name || user.name;
    if (req.body.email) {
      user.email = req.body.email.toLowerCase().trim();
    }
    if (req.body.password && req.body.password.trim() !== '') {
      user.password = req.body.password;
    }
    await user.save();
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (err) { 
    res.status(500).json({ message: 'Server Error', error: err.message }); 
  }
};
