const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getCategories,
  getQuestions,
  submitAttempt,
  getHistory,
  updateProfile
} = require('../controllers/studentController');

const router = express.Router();

router.use(protect);

router.put('/profile', updateProfile);
router.get('/categories', getCategories);
router.get('/categories/:categoryId/questions', getQuestions);
router.post('/attempt', submitAttempt);
router.get('/history', getHistory);

module.exports = router;
