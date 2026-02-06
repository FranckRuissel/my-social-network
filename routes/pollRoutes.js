const express = require('express');
const router = express.Router();
const { createPoll, votePoll, getEventPolls } = require('../controllers/pollController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createPoll);
router.post('/:pollId/vote', protect, votePoll);
router.get('/:eventId', getEventPolls);

module.exports = router;