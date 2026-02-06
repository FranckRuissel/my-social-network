const express = require('express');
const router = express.Router();
const { createTicketType, buyTicket, getEventTickets } = require('../controllers/ticketController');
const { protect } = require('../middleware/authMiddleware');

// Créer un type de billet (Organisateur seulement -> protect checkera l'identité dans le controller)
router.post('/types', protect, createTicketType);

// Voir les billets d'un événement (Public)
router.get('/types/:eventId', getEventTickets);

// Acheter un billet (Utilisateur connecté)
router.post('/buy', protect, buyTicket);

module.exports = router;