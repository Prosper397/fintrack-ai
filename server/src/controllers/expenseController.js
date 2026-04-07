// Les importations
const Expense = require('../models/Expense'); // On a importé le plan de la base de données
const { categorize } = require('../../../ai/categorizer');  // Correction : On remonte de 3 niveaux pour /ai

// Logique de récupération
exports.getExpenses = async (req , res) => {
    try {
        //.findAll est 1e méthode Sequelize qui génère 1e requete SQL "SELECT * FROM Expenses"
        // order: [['createdAt', 'DESC']] permet d'avoir les plus récents en haut de la liste
        const list = await Expense.findAll({order: [['createdAt', 'DESC']]});
        res.json(list);
    }
    catch (error)   {
        // Si la base de données est éteinte ou crash, on prévient le client
        res.status(500).json({ error: "Impossible de lire la base de données" });
    } // <-- On ferme le catch ici
}; // <-- On ferme getExpenses ici ! Maintenant elle est isolée.

// Logique de création(POST)
exports.createExpense = async (req, res) => {
    try {
        // "Destructuring": on extrait les variables envoyées pr le Frontend(React)
        const { description, amount } = req.body;

        // Etape IA :on envoie la description à notre fct intelligente
        //C'est ici que 'Mcdo' devient "Alimentation" gra^ce aux mots-clés
        const autoCategory = categorize(description);
        
        //Etape BDD: On crée l'entrée ds SQLite
        const newExpense = await Expense.create({
            description,
            amount : parseFloat(amount),
            category : autoCategory //On enregistre la catégorie trouvée pr l'IA
        });

        // On renvoie l'objet créé au Frontedn pr qu'il l'affiche instantanément
        res.status(201).json(newExpense);
    }
    catch (error) {
        console.error("Erreur Backend:", error);
        res.status(500).json({ error: "Erreur lors de l'enregistrement"});
    }
}; // <-- On ferme createExpense ici !

// Logique de suppression(DELETE)
exports.deleteExpense = async (req, res) => {
    try {
        // req.params.id récupère l'ID qui est dans l'URL (ex: /api/expenses/5)
        const idToDelete = req.params.id;

        // .destroy génère la requête SQL "DELETE FROM Expenses WHERE id = X"
        await Expense.destroy({ where: { id: idToDelete } });

        res.json({ message: "Dépense supprimée avec succès" });
    } catch (error) {
        res.status(500).json({ error: "Erreur lors de la suppression" });
    }
}; // <-- On ferme deleteExpense ici !