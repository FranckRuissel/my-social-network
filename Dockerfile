# Utilise une image Node.js légère
FROM node:18-alpine

# Crée le dossier de travail dans le conteneur
WORKDIR /app

# Copie les fichiers de dépendances
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie le reste du code source
COPY . .

# Expose le port 5000
EXPOSE 5000

# Commande de démarrage
CMD ["npm", "run", "dev"]