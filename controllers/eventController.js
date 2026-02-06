const Event = require('../models/Event');
const Group = require('../models/Group');

// @desc    Créer un nouvel événement
// @route   POST /api/events
// @access  Privé
const createEvent = async (req, res) => {
  try {
    const {
      nom, description, date_debut, date_fin, lieu, 
      photo_couverture, visibilite, groupe_id 
    } = req.body;

    // Validation basique
    if (!nom || !date_debut || !date_fin || !lieu) {
      return res.status(400).json({ message: 'Veuillez remplir les champs obligatoires' });
    }

    // Liste initiale des organisateurs (le créateur est forcément organisateur)
    let listeOrganisateurs = [req.user.id];
    let listeParticipants = [req.user.id]; // Le créateur participe par défaut
    
    // LOGIQUE MÉTIER GROUPE [cite: 33, 34]
    // Si l'événement est créé dans le contexte d'un groupe
    if (groupe_id) {
      const group = await Group.findById(groupe_id);
      
      if (!group) {
        return res.status(404).json({ message: 'Groupe lié non trouvé' });
      }

      // Vérifier si l'utilisateur a le droit de créer un event dans ce groupe
      // Règle: Admin toujours OK, Membre seulement si 'autoriser_creation_event_membres' est true
      const isAdmin = group.administrateurs.includes(req.user.id);
      const canCreate = isAdmin || group.autoriser_creation_event_membres; // [cite: 44]

      if (!canCreate) {
        return res.status(403).json({ message: "Vous n'avez pas la permission de créer un événement dans ce groupe" });
      }

      // "Invitation de tous les membres" 
      // On ajoute tous les membres du groupe aux participants de l'événement
      listeParticipants = [...new Set([...listeParticipants, ...group.membres])];
    }

    const event = await Event.create({
      nom,
      description,
      date_debut,
      date_fin,
      lieu,
      photo_couverture,
      visibilite: groupe_id ? 'prive' : visibilite, // Si groupe, souvent privé au groupe, sinon choix user
      groupe_lie: groupe_id || null,
      organisateurs: listeOrganisateurs,
      participants: listeParticipants
    });

    res.status(201).json(event);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Obtenir tous les événements
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
  try {
    // On peut filtrer par visibilité publique
    const events = await Event.find({ visibilite: 'public' })
      .populate('organisateurs', 'nom prenom');
    
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Participer à un événement
// @route   PUT /api/events/:id/join
// @access  Privé
const joinEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) return res.status(404).json({ message: 'Événement non trouvé' });

    if (event.participants.includes(req.user.id)) {
      return res.status(400).json({ message: 'Déjà participant' });
    }

    event.participants.push(req.user.id);
    await event.save();

    res.status(200).json({ message: `Vous participez à l'événement ${event.nom}` });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createEvent,
  getEvents,
  joinEvent
};