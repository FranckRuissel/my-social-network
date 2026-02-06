const mongoose = require('mongoose');

const ticketSchema = mongoose.Schema({
  ticket_type_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TicketType',
    required: true // [cite: 77]
  },
  // On lie quand même à un compte User si possible pour l'historique
  acheteur_user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  // Données spécifiques exigées par le cahier des charges pour le billet
  nom: {
    type: String, // [cite: 79]
    required: true
  },
  prenom: {
    type: String, // [cite: 80]
    required: true
  },
  adresse: {
    type: String, // [cite: 81]
    required: true
  },
  date_achat: {
    type: Date, // [cite: 82]
    default: Date.now
  }
});

module.exports = mongoose.model('Ticket', ticketSchema);