// Importons l'instance de connexion qu'on a configurée jst avant
// Correction : On récupère 'sequelize' (l'instance) et 'DataTypes' depuis sequelize
const { sequelize } = require('./index'); 
const { DataTypes } = require('sequelize');

// on définit le modèle 'Expense'(Dépense)
// Ds la base de données, Sequelize créera 1e table nommée "Expenses"
// Correction : On utilise sequelize (l'instance connectée) pour définir le modèle
const Expense = sequelize.define('Expense', {
    //Colonne 'description' : le nom de l'achat(ex: "Billet de train")
    description: {
        type: DataTypes.STRING, 
        allowNull: false   //on ne peut pas enregistrer 1e dépense sans nom
    },

    // Colonne 'amount' (le prix)
    amount: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    // Colonne 'category': l'étiquette(Alimentation, Transport, etc.)
    category: {
        type: DataTypes.STRING,
        defaultValue: 'Non classé' //Si l'IA ne trouve rien, on met cette valeur par défaut
    },

    // Colonne 'date' : qd l'achat a été fait
    date: {
        type: DataTypes.DATE,  // format date et heure
        defaultValue: DataTypes.NOW  //Si on ne précise rien, il prend l'heure exacte de l'enregistrement
    }
});

// Exportons ce modèle pr pvoir l'utiliser ds nos "Routes"(ex: Créer 1e dépense)
module.exports = Expense;