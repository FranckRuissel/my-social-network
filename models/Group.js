 const mongoose = require('mongoose');

const groupSchema = mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Le nom du groupe est requis'], // [cite: 38]
    trim: true
  },
  description: {
    type: String, // [cite: 39]
    default: ''
  },
  icone: {
    type: String, // [cite: 40]
    default: 'default-icon.png'
  },
  photo_couverture: {
    type: String, // [cite: 41]
    default: 'default-cover.jpg'
  },
  type: {
    type: String,
    enum: ['public', 'prive', 'secret'], // [cite: 42]
    default: 'public'
  },
  // Règles de gestion du groupe
  autoriser_publication_membres: {
    type: Boolean, // [cite: 43]
    default: true
  },
  autoriser_creation_event_membres: {
    type: Boolean, // [cite: 44]
    default: false
  },
  // Relations
  administrateurs: [{
    type: mongoose.Schema.Types.ObjectId, // [cite: 54] "1 ou plusieurs administrateurs"
    ref: 'User',
    required: true
  }],
  membres: [{
    type: mongoose.Schema.Types.ObjectId, // [cite: 53] "1 ou plusieurs membres"
    ref: 'User'
  }],
  // Lien vers les événements créés dans ce groupe (optionnel mais pratique)
  events: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Group', groupSchema);