const mongoose = require('mongoose');

// Schéma pour une réponse (reply)
const replySchema = mongoose.Schema({
  auteur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contenu: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Schéma pour un message principal
const messageSchema = mongoose.Schema({
  auteur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contenu: {
    type: String,
    required: [true, 'Le message ne peut pas être vide']
  },
  date: {
    type: Date,
    default: Date.now
  },
  // "Chaque membre peut répondre à un message" 
  reponses: [replySchema] 
});

// Schéma du Fil de discussion (Le conteneur)
const threadSchema = mongoose.Schema({
  // Liaison polymorphique (Soit Groupe, Soit Event)
  groupe_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group'
  },
  event_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  },
  messages: [messageSchema]
}, {
  timestamps: true
});

// VALIDATION STRICTE : "Un fil peut être lié à 1 groupe OU 1 événement mais pas les deux" 
threadSchema.pre('save', function(next) { // <--- PAS de async ici !
  // On vérifie que "next" existe avant de l'appeler, par sécurité
  if (typeof next !== 'function') {
      return; 
  }

  if (this.groupe_id && this.event_id) {
    return next(new Error("Un fil de discussion ne peut pas être lié à la fois à un groupe et un événement."));
  } else if (!this.groupe_id && !this.event_id) {
    return next(new Error("Un fil de discussion doit être lié à un groupe ou un événement."));
  }
  
  // Tout est bon
  next();
});

module.exports = mongoose.model('Thread', threadSchema);