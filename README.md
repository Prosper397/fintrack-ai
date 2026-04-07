# 📊 FinTrack AI — Gestionnaire de Finances Intelligent

**FinTrack AI** est une application Full-Stack moderne conçue pour suivre et analyser ses dépenses personnelles en temps réel. Sa force réside dans son **moteur d'intelligence artificielle (NLP)** qui catégorise automatiquement vos transactions (Alimentation, Transport, Loisirs, etc.) dès la saisie.

---

## 🚀 Fonctionnalités Clés
- **🧠 Catégorisation Automatique** : Utilisation d'une logique IA pour classer intelligemment chaque dépense selon sa description.
- **📈 Visualisation de Données** : Graphiques dynamiques en camembert (Recharts) pour une analyse budgétaire instantanée.
- **⚡ Architecture Full-Stack** : Frontend réactif avec React et Backend robuste sous Node.js (Express).
- **💾 Persistance SQLite** : Gestion des données fiable avec l'ORM Sequelize pour une sauvegarde locale sécurisée.
- **🎨 Interface Moderne** : Design épuré, responsive et icônes vectorielles avec Lucide-React.

---

## 🛠️ Stack Technique

### Frontend
- **Framework** : React.js (Vite)
- **Graphiques** : Recharts
- **Icônes** : Lucide-React
- **Communication** : Axios

### Backend & IA
- **Environnement** : Node.js (Express)
- **Base de données** : SQLite & Sequelize ORM
- **Logique IA** : Moteur de classification de texte (IA personnalisée)

---

## 📦 Installation et Lancement

### 1. Cloner le projet

git clone [https://github.com/Prosper397/fintrack-ai.git](https://github.com/Prosper397/fintrack-ai.git)
cd fintrack-ai

2. Lancer le Serveur (Backend)

cd server
npm install
npm run dev

Le serveur démarrera sur http://localhost:5000
3. Lancer le Client (Frontend)

cd ../client
npm install
npm run dev

L'application sera accessible sur http://localhost:5173
🧠 Architecture du Projet

L'application respecte les standards de développement moderne avec une structure MVC (Modèle-Vue-Contrôleur) :

    /ai : Cœur de l'intelligence artificielle pour le traitement du langage.

    /client : Interface utilisateur (React/Vite).

    /server : API REST, modèles de données et contrôleurs de logique métier.

📸 Aperçu du Projet
👤 Développeur

Prosper MIDOHUI Étudiant en 2ème année de Génie Informatique (IAI-TOGO) Passionné par le Développement Logiciel, la Quantitative Finance et l'IA.

Projet réalisé dans le cadre de l'apprentissage des architectures Full-Stack modernes.
