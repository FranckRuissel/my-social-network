const mongoose = require('mongoose');

// Schéma pour un commentaire sur une photo
const commentSchema = mongoose.Schema({
  auteur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  texte: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

// Schéma pour une photo
const photoSchema = mongoose.Schema({
  url: { type: String, required: true }, // Lien vers l'image stockée (ex: Cloudinary ou local)
  postee_par: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  commentaires: [commentSchema]
});

const albumSchema = mongoose.Schema({
  event_id: {
    type: mongoose.Schema.Types.ObjectId, // "Associé à 1 événement"
    ref: 'Event',
    required: true
  },
  titre: { type: String, required: true },
  photos: [photoSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Album', albumSchema);