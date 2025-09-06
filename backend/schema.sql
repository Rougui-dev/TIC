-- Script SQL complet pour la gestion des candidatures

-- Table des villes
CREATE TABLE villes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL UNIQUE
);

-- Table des universités
CREATE TABLE universites (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(150) NOT NULL UNIQUE,
    ville_id INT,
    FOREIGN KEY (ville_id) REFERENCES villes(id)
);

-- Table des domaines
CREATE TABLE domaines (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL UNIQUE
);

-- Table des utilisateurs (users)
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    prenoms VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    mot_de_passe VARCHAR(255) NOT NULL,
    role ENUM('admin', 'formateur', 'candidat') NOT NULL DEFAULT 'candidat',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des candidates
CREATE TABLE candidates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    prenoms VARCHAR(150) NOT NULL,
    telephone VARCHAR(20),
    email VARCHAR(150) NOT NULL UNIQUE,
    universite_id INT,
    domaine_id INT,
    ville_id INT,
    motivation TEXT,
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (universite_id) REFERENCES universites(id),
    FOREIGN KEY (domaine_id) REFERENCES domaines(id),
    FOREIGN KEY (ville_id) REFERENCES villes(id)
);
