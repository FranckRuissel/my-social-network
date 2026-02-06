const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/userController');

// Import du middleware de protection
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);

// Ajout de 'protect' comme second argument.
// L'ordre est important : D'abord on protège, ensuite on exécute getMe.
router.get('/me', protect, getMe);

module.exports = router;