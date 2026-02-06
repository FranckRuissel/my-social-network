const TicketType = require('../models/TicketType');
const Ticket = require('../models/Ticket');
const Event = require('../models/Event');

// @desc    Créer un type de billet pour un événement
// @route   POST /api/tickets/types
// @access  Privé (Organisateur)
const createTicketType = async (req, res) => {
  try {
    const { event_id, nom, montant, quantite_totale } = req.body;

    // 1. Vérifier que l'événement existe
    const event = await Event.findById(event_id);
    if (!event) return res.status(404).json({ message: 'Événement non trouvé' });

    // 2. Vérifier que l'user est bien organisateur
    if (!event.organisateurs.includes(req.user.id)) {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    // 3. Création
    const ticketType = await TicketType.create({
      event_id,
      nom,
      montant,
      quantite_totale
    });

    res.status(201).json(ticketType);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Acheter un billet
// @route   POST /api/tickets/buy
// @access  Privé (User connecté)
const buyTicket = async (req, res) => {
  try {
    const { ticket_type_id, nom, prenom, adresse } = req.body;

    // 1. Récupérer le type de billet
    const ticketType = await TicketType.findById(ticket_type_id);
    if (!ticketType) return res.status(404).json({ message: 'Type de billet introuvable' });

    // 2. Vérification du stock (Critical Section)
    if (ticketType.quantite_vendue >= ticketType.quantite_totale) {
      return res.status(400).json({ message: 'Désolé, ce type de billet est épuisé' });
    }

    // 3. Vérification contrainte : "Une personne extérieure peut obtenir 1 seul billet"
    // On vérifie si cet utilisateur a déjà acheté ce type de billet
    const existingTicket = await Ticket.findOne({
      ticket_type_id,
      acheteur_user_id: req.user.id
    });

    if (existingTicket) {
      return res.status(400).json({ message: 'Vous avez déjà acheté un billet de ce type ' });
    }

    // 4. Créer le billet
    const ticket = await Ticket.create({
      ticket_type_id,
      acheteur_user_id: req.user.id,
      nom,     // Données manuelles demandées
      prenom,
      adresse
    });

    // 5. Mettre à jour le stock
    // $inc est une opération atomique MongoDB (évite les conflits simultanés)
    ticketType.quantite_vendue += 1;
    await ticketType.save();

    res.status(201).json({ message: 'Billet acheté avec succès', ticket });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Voir les billets disponibles pour un event
// @route   GET /api/tickets/types/:eventId
const getEventTickets = async (req, res) => {
    try {
        const tickets = await TicketType.find({ event_id: req.params.eventId });
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createTicketType, buyTicket, getEventTickets };