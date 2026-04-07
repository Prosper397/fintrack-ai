//1. Importattion des modules(Les outils)

const express = require('express');  // Le moteur qui gère les requetes HTTP(GET, POST, etc.)
const cors = require('cors'); // Le garde-barrière qui autorise le futur React à parler au serveur
const dotenv = require('dotenv');  // le lecteur qui va chercher nos secrets ds le fichier .env

// Importation de notre fct de connexion personnalisée depuis le dossier models
//Ns utilisons { connectDB } car on a exporté 1 objet contenant cette fct ds index.js
const { connectDB } = require('./src/models/index');

// --- AJOUT : Importation des routes pour les dépenses ---
const expenseRoutes = require('./src/routes/expenses');

//2. Configuration initiale

dotenv.config();  // on active la lecture du fichier .env dès le démarrage
const app = express(); // On crée l'instance de notre application serveur

//3. Middlwares(les filtres de passage)

app.use(cors());  // On active CORS pr éviter les erreurs de sécurité entre domaines
app.use(express.json());  // On dit qu serveur : "si on t'envoie du JSON, transforme-le en objet JS utilisable"

// --- AJOUT : Activation des routes ---
// On dit à l'app d'utiliser le fichier expenseRoutes pour toutes les requêtes vers /api/expenses
app.use('/api/expenses', expenseRoutes);

// 4. routes de test
app.get('/', (req, res) => {
    res.json({message: "Le serveur et la DB sont en ligne !"});
});

// 5. Démarrage du serveur
const PORT = process.env.PORT || 5000;

/*Ns transformons la fct de rappel(callback) en fct 'async'.Pourquoi?
R : Car 'connectDB()' est 1e opération asynchrone(elle prend du tps).
L'utilisation de 'await' garantit que la DB est connectée avt de logger le message de succès */
app.listen(PORT, async () => {
    try {
        /*On tente la connexion à SQLite.Si cette ligne échoue, le catch attrapera l'erreur
         */
        await connectDB();
        console.log("`===========================================");
        console.log("` BASE DE DONNÉES : Connectée et Synchro.");
        console.log(` SERVEUR : Démarré sur http://localhost:${PORT}`);
        console.log("===========================================");
    } catch (error) {
        console.error(" ERREUR AU DÉMARRAGE :", error.message);
        process.exit(1); // on arrête le seveur car sans DB, il ne peut pas fctionner
        //correctement
    }
});