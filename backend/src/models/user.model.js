const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true,
    },
    prenoms: {
        type: String,
        required: true,
    },
    telephone: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    universite: {
        type: String,
    },
    secteur: {
        type: String,
    },
    domaine: {
        type: String,
    },
    adresse: {
        type: String,
    },
    motivation: {
        type: String,
    },
    role: {
        type: String,
        enum: ['candidat', 'formateur'],
        default: 'candidat',
    },
    mot_de_passe: {
        type: String,
    },
    date_creation: {
        type: Date,
        default: Date.now,
    }
});

module.exports = mongoose.model('User', UserSchema);
