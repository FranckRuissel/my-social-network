const Thread = require('../models/Thread');
const Group = require('../models/Group');
const Event = require('../models/Event');

// Fonction utilitaire pour vérifier les droits (Membre du groupe ou Participant Event)
const checkPermissions = async (userId, entityId, type) => {
    if (type === 'group') {
        const group = await Group.findById(entityId);
        if (!group) throw new Error('Groupe introuvable');
        // Vérifier si l'user est membre ou admin
        if (!group.membres.includes(userId) && !group.administrateurs.includes(userId)) {
            throw new Error('Vous devez être membre du groupe pour participer au fil de discussion');
        }
        // Vérifier si la publication est autorisée pour les membres [cite: 43]
        if (!group.administrateurs.includes(userId) && !group.autoriser_publication_membres) {
             throw new Error("Seuls les administrateurs peuvent publier dans ce groupe");
        }
    } else if (type === 'event') {
        const event = await Event.findById(entityId);
        if (!event) throw new Error('Événement introuvable');
        if (!event.participants.includes(userId) && !event.organisateurs.includes(userId)) {
            throw new Error("Vous devez participer à l'événement pour écrire");
        }
    }
};

// @desc    Récupérer (ou créer si vide) le fil d'un Groupe ou Event
// @route   GET /api/threads/:type/:id
// @access  Privé
const getThread = async (req, res) => {
    try {
        const { type, id } = req.params; // type = 'group' ou 'event'
        
        // On construit la requête dynamiquement
        let query = {};
        if (type === 'group') query.groupe_id = id;
        else if (type === 'event') query.event_id = id;
        else return res.status(400).json({ message: 'Type invalide (group ou event attendu)' });

        // Chercher le fil existant
        let thread = await Thread.findOne(query)
            .populate('messages.auteur', 'nom prenom avatar')
            .populate('messages.reponses.auteur', 'nom prenom avatar');

        // S'il n'existe pas encore (premier message), on renvoie un objet vide ou on le crée
        // Pour simplifier le frontend, on renvoie un thread vide si null
        if (!thread) {
            return res.status(200).json({ messages: [] });
        }

        res.status(200).json(thread);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Poster un message
// @route   POST /api/threads/:type/:id/messages
// @access  Privé
const postMessage = async (req, res) => {
    try {
        const { type, id } = req.params;
        const { contenu } = req.body;

        // 1. Vérifier les permissions (Est-ce que je suis membre ?)
        await checkPermissions(req.user.id, id, type);

        // 2. Trouver le fil ou le créer
        let query = {};
        if (type === 'group') query.groupe_id = id;
        else query.event_id = id;

        let thread = await Thread.findOne(query);

        // Si pas de fil, on le crée (Le premier message initialise le fil)
        if (!thread) {
            thread = new Thread(query);
        }

        // 3. Ajouter le message
        const newMessage = {
            auteur: req.user.id,
            contenu: contenu
        };

        thread.messages.push(newMessage);
        await thread.save();

        res.status(201).json(thread);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Répondre à un message spécifique
// @route   POST /api/threads/messages/:messageId/reply
// @access  Privé
const replyToMessage = async (req, res) => {
    try {
        const { messageId } = req.params;
        const { contenu } = req.body;

        // Trouver le fil qui contient ce message
        const thread = await Thread.findOne({ "messages._id": messageId });

        if (!thread) {
            return res.status(404).json({ message: 'Message introuvable' });
        }

        // Identifier le message précis dans le tableau
        const message = thread.messages.id(messageId);

        // Ajouter la réponse
        message.reponses.push({
            auteur: req.user.id,
            contenu: contenu
        });

        await thread.save();
        res.status(201).json(thread);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getThread, postMessage, replyToMessage };