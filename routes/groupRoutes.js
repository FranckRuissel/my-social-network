const express = require('express');
const router = express.Router();
const { 
    createGroup, 
    getGroups, 
    getGroupById, 
    joinGroup 
} = require('../controllers/groupController');

const { protect } = require('../middleware/authMiddleware');

// Route pour lister tous les groupes (public) et en créer un (privé)
router.route('/')
    .get(getGroups)
    .post(protect, createGroup);

// Route pour rejoindre un groupe (privé)
// L'ordre est important : mettre les routes spécifiques avant les routes avec :id générique si besoin
router.put('/:id/join', protect, joinGroup);

// Route pour voir un seul groupe
router.get('/:id', protect, getGroupById);

module.exports = router;