const Poll = require('../models/Poll');
const Event = require('../models/Event');

// @desc    Créer un sondage pour un événement
// @route   POST /api/polls
const createPoll = async (req, res) => {
  try {
    const { event_id, titre, questions } = req.body;

    // Vérifier si l'user est organisateur de l'event
    const event = await Event.findById(event_id);
    if (!event) return res.status(404).json({ message: 'Event non trouvé' });

    if (!event.organisateurs.includes(req.user.id)) {
      return res.status(403).json({ message: 'Seuls les organisateurs peuvent créer un sondage' });
    }

    const poll = await Poll.create({
      event_id,
      titre,
      questions, // Attend un tableau d'objets {texte, options: [{texte: "A"}, {texte: "B"}]}
      cree_par: req.user.id
    });

    res.status(201).json(poll);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Voter à une question d'un sondage
// @route   POST /api/polls/:pollId/vote
const votePoll = async (req, res) => {
  try {
    const { questionId, optionId } = req.body;
    const poll = await Poll.findById(req.params.pollId);

    if (!poll) return res.status(404).json({ message: 'Sondage introuvable' });

    // 1. Trouver la question
    const question = poll.questions.id(questionId);
    if (!question) return res.status(404).json({ message: 'Question introuvable' });

    // 2. Vérifier si l'utilisateur a déjà voté pour CETTE question
    // On parcourt toutes les options de cette question pour voir si l'ID user est présent
    const aDejaVote = question.options.some(opt => opt.votes.includes(req.user.id));

    if (aDejaVote) {
      return res.status(400).json({ message: 'Vous avez déjà voté pour cette question' });
    }

    // 3. Ajouter le vote
    const option = question.options.id(optionId);
    if (!option) return res.status(404).json({ message: 'Option introuvable' });

    option.votes.push(req.user.id);
    await poll.save();

    res.status(200).json({ message: 'Vote pris en compte' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Voir les sondages d'un event
const getEventPolls = async (req, res) => {
    const polls = await Poll.find({ event_id: req.params.eventId });
    res.json(polls);
};

module.exports = { createPoll, votePoll, getEventPolls };