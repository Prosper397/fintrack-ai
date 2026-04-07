import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Wallet, Trash2, Tag } from 'lucide-react';

// Importons nos nouveaux composants personnalisés
// CORRECTION : ExpenseForm pointait sur Charts par erreur
import ExpenseForm from './components/ExpenseForm'; 
import Charts from './components/Charts';

function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => { fetchExpenses(); }, []);

  const fetchExpenses = async () => {
    try {
      // CORRECTION : "htpp" est devenu "http"
      const res = await axios.get('http://localhost:5000/api/expenses');
      setExpenses(res.data);
    } catch (error) {
      console.error("Erreur de chargement", error);
    }
  };

  const handleAdd = async (newData) => {
    const res = await axios.post('http://localhost:5000/api/expenses', newData);
    setExpenses([res.data, ...expenses]);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`);
    setExpenses(expenses.filter(e => e.id !== id));
  };

  // --- LE TRÉFONDS : CALCUL DU TOTAL GLOBAL ---
  // .reduce additionne tous les montants du tableau 'expenses'
  const totalExpenses = expenses.reduce((acc, item) => acc + item.amount, 0);

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom:'20px' }}>
        <Wallet color='#2563eb' />
        <h1>FinTrack AI</h1>
      </header>

      {/* Affichage du solde total (Le Fond : Information clé) */}
      <div style={{ 
        background: '#1e293b', 
        color: 'white', 
        padding: '20px', 
        borderRadius: '12px', 
        marginBottom: '25px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
      }}>
        <span style={{ opacity: 0.8, fontSize: '0.9rem' }}>Dépenses totales</span>
        <span style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{totalExpenses.toFixed(2)} €</span>
      </div>

      {/*Utilisation des composants*/}
      <Charts data={expenses} />
      <ExpenseForm onAdd={handleAdd} />

      <section>
        <h2 style={{ fontSize: '1.1rem', color: "#64748b", marginBottom: '15px' }}>Dernières transactions</h2>
        
        {/* LE FOND : Gestion du cas où la liste est vide */}
        {expenses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px', color: '#94a3b8', border: '2px dashed #f1f5f9', borderRadius: '12px' }}>
            Aucune dépense pour le moment.
          </div>
        ) : (
          expenses.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #eee'}}>
              <div>
                <div style={{ fontWeight: 'bold' }}>{item.description}</div>
                <div style={{ fontSize: '12px', color: "#2563eb"}}><Tag size={12}/>{item.category}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px'}}>
                <span style={{ color: '#e11d48', fontWeight: 'bold' }}>-{item.amount}€</span>
                <Trash2 
                  size={16} 
                  onClick={() => handleDelete(item.id)}
                  style={{ cursor: 'pointer', color: '#ccc'}}
                />
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default App;