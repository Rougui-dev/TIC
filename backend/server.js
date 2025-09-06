const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware pour analyser les requêtes JSON
app.use(express.json());

// Middleware pour gérer les requêtes cross-origin (CORS)
app.use(cors());

// Exemple de route pour l'accueil de l'API
app.get('/', (req, res) => {
    res.send('API RCUN is running...');
});

// Route pour le formulaire d'inscription
app.post('/api/register', (req, res) => {
    const { name, email, phone } = req.body;
    
    // Ici, vous ajouterez la logique de validation et de sauvegarde des données
    console.log('Données reçues pour l\'inscription :', { name, email, phone });

    // Envoi d'une réponse de succès (simulation)
    res.status(200).json({ message: 'Inscription réussie !' });
});

// Route pour la connexion
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    // Ici, vous ajouterez la logique de vérification des identifiants
    console.log('Données reçues pour la connexion :', { email, password });

    // Envoi d'une réponse de succès (simulation)
    res.status(200).json({ message: 'Connexion réussie !' });
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});