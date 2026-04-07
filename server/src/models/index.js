// On importe la classe principale de la bibliothèque 'sequelize'
// Sequelize est 1 "ORM"(Object-Relational Mapping)  : Il traduit ton JS en SQL automatiquement
const { Sequelize } = require('sequelize');


// créons 1e nouvelle instance(1 objet vivant) de la connexion
// On lui donne 1 objet de configuration {} avec des paramètres précis 

const sequelize = new Sequelize({
    // 'dialect' est le langage dela base de données. Ici, sqlite
    // pas besoin de serveur externe(comme MySQL), tt est ds Simple fichier
    dialect: 'sqlite',
    // 'storage' : C'est le chemin et le nom du fichier ou nos données seront 
    // réellement écrites
    // './database.sqlite' signifie "crée le fichier ici, ds le dossier courant"
    storage: './database.sqlite',
    /*'logging' : par défaut, Sequelize affiche tt le code SQL généré ds la console
    On le met à 'false' pr garder 1 terminal propre et lisible */
    logging: false
});

// ftc asynchrone pr tester si la connexion fonctionne 
// On utilise 'async' car parler à 1e base de données prend du tps
//(qlqs millisecondes)
const connectDB = async () => {
    try {
        // 'authenticate' essaie d'ouvrir la porte de la base de données
        // 'await' dit au programme d'attendre que la porte s'ouvre avt de continuer
        await sequelize.authenticate();
        console.log(' Connexion à SQLite réussie(La porte est ouverte). ');
        // 'sync' regarde nos modèles(schémas) et les compare à ce qu'il y a ds le fichier .sqlite
        // '{ alter : true}' dit : "Si j'ajoute 1e colonne ds mon code plus tard, mets à jr la table
        // sans tout supprimer"
        await sequelize.sync({ alter: true });
        console.log(" base de données synchronisée(Les tables sont prêtes).");
    }
    catch (error){
        //Si la connexion échoue(ex: fichier protégé en écriture), on affiche l'erreur
        console.error(' Impossible de se connecter à la base de données:', error);
    }
};

// On exporte 'sequelize'(pr définir des modèles) et 'connectDB'(pr le lancer au démarrage)
module.exports = { sequelize, connectDB };