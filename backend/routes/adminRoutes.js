const express = require('express');
const { protect, admin } = require('../middleware/authMiddleware');
const {
  getCategories, createCategory, deleteCategory,
  getQuestions, createQuestion, deleteQuestion,
  getUsers, deleteUser,
  getAttempts
} = require('../controllers/adminController');

const router = express.Router();

router.use(protect, admin);

router.route('/categories').get(getCategories).post(createCategory);
router.delete('/categories/:id', deleteCategory);

router.route('/categories/:categoryId/questions').get(getQuestions).post(createQuestion);
router.delete('/questions/:id', deleteQuestion);

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

router.get('/attempts', getAttempts);

module.exports = router;
