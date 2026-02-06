const Album = require('../models/Album');

// @desc    Créer un album vide
// @route   POST /api/albums
const createAlbum = async (req, res) => {
    try {
        const { event_id, titre } = req.body;
        // (Idéalement : vérifier que l'user est participant ou organisateur)
        const album = await Album.create({ event_id, titre, photos: [] });
        res.status(201).json(album);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Ajouter une photo
// @route   POST /api/albums/:id/photos
const addPhoto = async (req, res) => {
    try {
        const { url } = req.body; // URL de l'image
        const album = await Album.findById(req.params.id);

        if (!album) return res.status(404).json({ message: 'Album introuvable' });

        album.photos.push({
            url,
            postee_par: req.user.id
        });

        await album.save();
        res.status(201).json(album);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Commenter une photo
// @route   POST /api/albums/photos/:photoId/comment
const commentPhoto = async (req, res) => {
    try {
        const { texte } = req.body;
        // On cherche l'album qui contient cette photo
        const album = await Album.findOne({ "photos._id": req.params.photoId });

        if (!album) return res.status(404).json({ message: 'Photo introuvable' });

        const photo = album.photos.id(req.params.photoId);
        
        photo.commentaires.push({
            auteur: req.user.id,
            texte
        });

        await album.save();
        res.status(201).json(album);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createAlbum, addPhoto, commentPhoto };