const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Le nom est requis']
  },
  prenom: {
    type: String,
    required: [true, 'Le prénom est requis']
  },
  email: {
    type: String,
    required: [true, "L'email est requis"],
    unique: true, // Spécification stricte 
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Veuillez ajouter un email valide'
    ]
  },
  password: {
    type: String,
    required: [true, 'Le mot de passe est requis'],
    minlength: 6
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  avatar: {
    type: String,
    default: 'no-photo.jpg'
  },
  // Pour gérer les relations futures (Groupes, Events)
  events_created: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event'
  }],
  groups_joined: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group'
  }]
}, {
  timestamps: true // Crée automatiquement createdAt et updatedAt
});

module.exports = mongoose.model('User', userSchema);