const Group = require('../models/Group');
const User = require('../models/User');

// @desc    Créer un nouveau groupe
// @route   POST /api/groups
// @access  Privé (nécessite d'être connecté)
const createGroup = async (req, res) => {
  try {
    const { 
      nom, 
      description, 
      type, 
      icone, 
      photo_couverture,
      autoriser_publication_membres,
      autoriser_creation_event_membres 
    } = req.body;

    if (!nom) {
      return res.status(400).json({ message: 'Le nom du groupe est obligatoire' });
    }

    // Le créateur (req.user.id) est automatiquement ajouté comme admin et membre
    const group = await Group.create({
      nom,
      description,
      type, // 'public', 'prive', ou 'secret'
      icone,
      photo_couverture,
      autoriser_publication_membres,
      autoriser_creation_event_membres,
      administrateurs: [req.user.id],
      membres: [req.user.id]
    });

    // Optionnel : Mettre à jour l'utilisateur pour ajouter ce groupe à sa liste
    await User.findByIdAndUpdate(req.user.id, {
        $push: { groups_joined: group._id }
    });

    res.status(201).json(group);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Obtenir tous les groupes (filtre possible pour ne pas montrer les secrets)
// @route   GET /api/groups
// @access  Public (ou Privé selon préférence, ici Public pour voir l'offre)
const getGroups = async (req, res) => {
  try {
    // On ne montre pas les groupes 'secret' dans la liste globale
    const groups = await Group.find({ type: { $ne: 'secret' } })
      .select('-membres -administrateurs'); // On allège la réponse

    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Obtenir un groupe par son ID
// @route   GET /api/groups/:id
// @access  Privé (pour vérifier si on a le droit de voir un groupe privé)
const getGroupById = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id)
      .populate('membres', 'nom prenom avatar') // On récupère les infos simples des membres
      .populate('administrateurs', 'nom prenom');

    if (!group) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }

    // Logique de sécurité simple : si privé et user pas membre, on pourrait bloquer l'accès ici
    // Pour l'instant, on renvoie tout.

    res.status(200).json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Rejoindre un groupe
// @route   PUT /api/groups/:id/join
// @access  Privé
const joinGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Groupe non trouvé' });
    }

    // Vérifier si l'utilisateur est déjà membre
    if (group.membres.includes(req.user.id)) {
      return res.status(400).json({ message: 'Vous êtes déjà membre de ce groupe' });
    }

    // Ajout du membre
    group.membres.push(req.user.id);
    await group.save();

    // Mise à jour côté utilisateur aussi
    await User.findByIdAndUpdate(req.user.id, {
        $push: { groups_joined: group._id }
    });

    res.status(200).json({ message: `Vous avez rejoint le groupe ${group.nom}` });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createGroup,
  getGroups,
  getGroupById,
  joinGroup
};