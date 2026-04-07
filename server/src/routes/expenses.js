const express = require('express');
const router = express.Router(); // le système de rouztage d'Express
const expenseController = require('../controllers/expenseController');  //Importation du cerveau(controller)

// les auiguillages(routes)

// Qd React fait "GET /api/expenses", on appelle getExpenses
router.get('/', expenseController.getExpenses);

//Qd React fait "POST /api/expenses",  on appelle createExpense
router.post('/', expenseController.createExpense);

//Qd React fait "DELETE /api/expenses/12", on appelle deleteExpense
// Le ":id" est 1e variable dynamique qui change pr chq dépense
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;  // On exporte l'aiguillage pr qu'app.js puisse l'utiliser