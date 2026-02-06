
const mongoose = require('mongoose');

// Schéma pour un choix de réponse (ex: "Oui", "Non")
const optionSchema = mongoose.Schema({
  texte: { type: String, required: true },
  // On stocke les IDs des votants pour éviter qu'ils votent 2 fois
  votes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] 
});

// Schéma pour une question
const questionSchema = mongoose.Schema({
  texte: { type: String, required: true },
  options: [optionSchema] // "Plusieurs réponses possibles"
});

const pollSchema = mongoose.Schema({
  event_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  titre: { type: String, required: true },
  questions: [questionSchema], // "1 ou plusieurs questions"
  cree_par: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Poll', pollSchema);