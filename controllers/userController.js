const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// @desc    Enregistrer un nouvel utilisateur
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    // 1. Récupération des données envoyées par le client
    const { nom, prenom, email, password } = req.body;

    // Validation basique : vérifier que tous les champs sont là
    if (!nom || !prenom || !email || !password) {
      return res.status(400).json({ message: 'Merci de remplir tous les champs' });
    }

    // 2. Vérifier si l'utilisateur existe déjà
    // SPECIFICATION: "Il ne peut pas y avoir deux utilisateurs avec le même email." 
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Cet utilisateur existe déjà' });
    }

    // 3. Hashage (cryptage) du mot de passe pour la sécurité
    // On génère un "salt" (grain de sel) pour complexifier le cryptage
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Création de l'utilisateur dans la base de données
    const user = await User.create({
      nom,
      prenom,
      email,
      password: hashedPassword, // On ne stocke jamais le mot de passe en clair !
    });

    // 5. Réponse au client si tout s'est bien passé
    if (user) {
      res.status(201).json({
        _id: user.id,
        nom: user.nom,
        email: user.email,
        token: generateToken(user._id), // On donne un jeton d'accès direct
      });
    } else {
      res.status(400).json({ message: 'Données utilisateur invalides' });
    }

  } catch (error) {
    // Gestion des erreurs (ex: problème de serveur)
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authentifier un utilisateur (Login)
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Trouver l'utilisateur par son email
    const user = await User.findOne({ email });

    // 2. Vérifier le mot de passe
    // bcrypt compare le mot de passe envoyé avec le hash stocké en base
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user.id,
        nom: user.nom,
        email: user.email,
        token: generateToken(user._id), // Le sésame pour accéder aux routes privées
      });
    } else {
      res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Récupérer les infos de l'utilisateur connecté (Profil)
// @route   GET /api/users/me
// @access  Privé
const getMe = async (req, res) => {
  // req.user sera défini par notre Middleware d'authentification (prochaine étape)
  const { _id, nom, email } = await User.findById(req.user.id);

  res.status(200).json({
    id: _id,
    nom,
    email,
  });
};

// Fonction utilitaire pour générer le JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d', // Le token est valide 30 jours
  });
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};