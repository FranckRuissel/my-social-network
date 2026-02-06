const mongoose = require('mongoose');

const ticketTypeSchema = mongoose.Schema({
  event_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true
  },
  nom: {
    type: String, // [cite: 72]
    required: true
  },
  montant: {
    type: Number, // [cite: 73]
    required: true,
    min: 0
  },
  quantite_totale: {
    type: Number, // [cite: 74]
    required: true
  },
  quantite_vendue: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Méthode virtuelle pour savoir s'il en reste
ticketTypeSchema.virtual('est_epuise').get(function() {
  return this.quantite_vendue >= this.quantite_totale;
});

module.exports = mongoose.model('TicketType', ticketTypeSchema);