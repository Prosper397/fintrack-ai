// 1. Importons le dictionnaire qu'on vient de créer
const keywords = require('./keywords.json');

/*La fct 'categorize' est le coeur de l'intelligence.Elle prend 1e phrase
(la description) et renvoie 1e étiquette*/

const categorize = (description) => {
    //On transforme tout en minuscules pr que "Pizza" et "pizza" soient traités de la mm façon
    // .trim() enlève les espaces inutiles au début et à la fin
    const text = description.toLowerCase().trim();
    //Par défaut, si on ne trouve rien, on classe ds "Autres"
    let foundCategory = "Autres";
    // Nous récupérons toutes les catégories(les clés du JSON : Alimentation,
    //Transport...)
    const categories = Object.keys(keywords);
    // Parcourons chq catégorie 1e par 1e
    categories.forEach(category => {
        //Pr la catégorie actuelle(ex: Alimentation), on regarde chq mot-clé(ex: pizza)
        keywords[category].forEach(word => {
            //Si la description contient le mot-clé, on a trouvé
            //.includes() est 1e méthode JS qui vérifie la présence d'1e sous-chaine
            if(text.includes(word)) {
                foundCategory = category;
            }
        });
    });
    return foundCategory;
};

// Exportons la fct pr que le serveur (routes/expenses.js) puisse l'utiliser
module.exports = { categorize };