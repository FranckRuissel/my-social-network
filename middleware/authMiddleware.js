const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Fonction middleware qui sera insérée avant les contrôleurs protégés
const protect = async (req, res, next) => {
  let token;

  // 1. Vérifier si le header "Authorization" est présent et commence par "Bearer"
  // Format attendu : "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 2. Extraire le token (on retire le mot "Bearer " au début)
      token = req.headers.authorization.split(' ')[1];

      // 3. Décoder le token pour lire l'ID de l'utilisateur qu'il contient
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Chercher l'utilisateur dans la base de données sans son mot de passe
      // On attache ensuite cet utilisateur à l'objet 'req' pour que les contrôleurs puissent l'utiliser
      req.user = await User.findById(decoded.id).select('-password');

      // 5. Tout est bon, on passe au contrôleur suivant
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Non autorisé, token invalide' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
  }
};

module.exports = { protect };