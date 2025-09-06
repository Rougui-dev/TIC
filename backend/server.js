const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./src/models/user.model'); // Import du modèle utilisateur

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware pour analyser les requêtes JSON
app.use(express.json());

// Middleware pour gérer les requêtes cross-origin (CORS)
app.use(cors());

// URL de connexion à MongoDB
const MONGODB_URI = 'mongodb://localhost:27017/rcun';

// Connexion à la base de données
mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('Connecté à la base de données MongoDB !');
}).catch(err => {
    console.error('Erreur de connexion à la base de données :', err);
});

// Route pour les candidats
app.post('/api/candidates', async (req, res) => {
    try {
        const { nom, prenoms, telephone, email, universite, secteur, adresse, motivation } = req.body;

        // Vérification si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Cet e-mail est déjà utilisé.' });
        }

        // Création d'un nouvel candidat
        const newUser = new User({
            nom,
            prenoms,
            telephone,
            email,
            universite,
            secteur,
            adresse,
            motivation,
            role: 'candidat'
        });
        await newUser.save();

        res.status(201).json({ message: 'Inscription candidat réussie !' });
    } catch (error) {
        console.error('Erreur lors de l\'inscription candidat :', error);
        res.status(500).json({ message: 'Une erreur est survenue lors de l\'inscription.' });
    }
});

// Route pour les formateurs
app.post('/api/trainers', async (req, res) => {
    try {
        const { nom, prenoms, telephone, email, adresse, domaine, motivation } = req.body;

        // Vérification si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Cet e-mail est déjà utilisé.' });
        }

        // Création d'un nouvel formateur
        const newUser = new User({
            nom,
            prenoms,
            telephone,
            email,
            domaine,
            adresse,
            motivation,
            role: 'formateur'
        });
        await newUser.save();

        res.status(201).json({ message: 'Inscription formateur réussie !' });
    } catch (error) {
        console.error('Erreur lors de l\'inscription formateur :', error);
        res.status(500).json({ message: 'Une erreur est survenue lors de l\'inscription.' });
    }
});

// Route pour la connexion
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Recherche de l'utilisateur par email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
        }

        // Vérification du mot de passe (pour l'instant en texte brut, à améliorer avec bcrypt)
        if (user.mot_de_passe !== password) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
        }

        res.status(200).json({ message: 'Connexion réussie !', user: { nom: user.nom, prenoms: user.prenoms, role: user.role } });
    } catch (error) {
        console.error('Erreur lors de la connexion :', error);
        res.status(500).json({ message: 'Une erreur est survenue lors de la connexion.' });
    }
});

// Route pour récupérer tous les utilisateurs
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find({}, '-mot_de_passe -__v'); // Exclure mot_de_passe et __v
        res.status(200).json(users);
    } catch (error) {
        console.error('Erreur lors de la récupération des utilisateurs :', error);
        res.status(500).json({ message: 'Une erreur est survenue lors de la récupération des utilisateurs.' });
    }
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
