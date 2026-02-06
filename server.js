const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan'); // Logger HTTP
const connectDB = require('./config/db.js');

// Import des routes
const userRoutes = require('./routes/userRoutes');
const groupRoutes = require('./routes/groupRoutes');
const eventRoutes = require('./routes/eventRoutes');
const threadRoutes = require('./routes/threadRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const pollRoutes = require('./routes/pollRoutes');
const albumRoutes = require('./routes/albumRoutes');

// Chargement des variables d'environnement
dotenv.config();

// Connexion à la Base de Données
connectDB();

const app = express();

// --- MIDDLEWARES ---
// Active les logs dans la console (Indispensable pour le débug)
app.use(morgan('dev')); 
// Autorise les requêtes Cross-Origin
app.use(cors());
// Parse le JSON dans les requêtes
app.use(express.json());

// --- ROUTE DE BASE ---
app.get('/', (req, res) => {
  res.json({ message: 'API My Social Network is running 🚀' });
});

// --- ROUTES API ---
app.use('/api/users', userRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/threads', threadRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/polls', pollRoutes);
app.use('/api/albums', albumRoutes);

// --- GESTION DES ERREURS 404 (Route non trouvée) ---
app.use((req, res, next) => {
  const error = new Error(`Route non trouvée - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

// --- GESTIONNAIRE D'ERREURS GLOBAL ---
// Renvoie du JSON propre à Postman même en cas de crash
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ################################################
  Serveur démarré sur le port ${PORT}
   URL: http://localhost:${PORT}
   Mode: ${process.env.NODE_ENV || 'development'}
  ################################################
  `);
});