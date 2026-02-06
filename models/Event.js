const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
  // --- Configuration essentielle (Cahier des charges p.2) ---
  nom: {
    type: String,
    required: [true, "Le nom de l'événement est requis"], // [cite: 24]
    trim: true
  },
  description: {
    type: String, // [cite: 25]
    required: [true, "Une description est requise"]
  },
  date_debut: {
    type: Date,
    required: [true, "La date de début est requise"] // [cite: 26]
  },
  date_fin: {
    type: Date,
    required: [true, "La date de fin est requise"] // [cite: 27]
  },
  lieu: {
    type: String, // Pourrait être un objet {lat, long, adresse} pour aller plus loin
    required: [true, "Le lieu est requis"] // [cite: 28]
  },
  photo_couverture: {
    type: String, // [cite: 29]
    default: 'default-event.jpg'
  },
  visibilite: {
    type: String,
    enum: ['public', 'prive'], // [cite: 30]
    default: 'public'
  },
  
  // --- Relations (Cahier des charges p.3) ---
  // "Un événement est géré par 1 ou plusieurs organisateurs" [cite: 51]
  organisateurs: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }],
  
  // "Un événement peut avoir une multitude de participants" [cite: 50]
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  
  // Lien avec un groupe ("Création d'événements au sein d'un groupe") [cite: 33]
  groupe_lie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    default: null
  },

  // --- Préparation pour les modules futurs (Liens virtuels ou IDs) ---
  // Nous lierons les Albums, Sondages et Billets via des références dans leurs propres modèles
  // pour éviter que le document Event ne devienne trop lourd.

}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);