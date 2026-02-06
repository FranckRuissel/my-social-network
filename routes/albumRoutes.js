const express = require('express');
const router = express.Router();
const { createAlbum, addPhoto, commentPhoto } = require('../controllers/albumController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createAlbum);
router.post('/:id/photos', protect, addPhoto);
router.post('/photos/:photoId/comment', protect, commentPhoto);

module.exports = router;