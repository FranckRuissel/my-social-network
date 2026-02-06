const express = require('express');
const router = express.Router();
const { getThread, postMessage, replyToMessage } = require('../controllers/threadController');
const { protect } = require('../middleware/authMiddleware');

// Récupérer le fil d'un groupe ou event
// Exemple: GET /api/threads/group/12345
router.get('/:type/:id', protect, getThread);

// Poster un message
// Exemple: POST /api/threads/group/12345/messages
router.post('/:type/:id/messages', protect, postMessage);

// Répondre à un message (on a juste besoin de l'ID du message)
// Exemple: POST /api/threads/messages/98765/reply
router.post('/messages/:messageId/reply', protect, replyToMessage);

module.exports = router;