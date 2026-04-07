// Composant isolé
import React, { useState } from 'react';
import { PlusCircle  } from 'lucide-react';

// On reçoit "onAdd" en PROPS(1e fct qui vient du parent App.jsx)
function ExpenseForm({ onAdd }) {
    // Correction technique : On utilise [ ] et non { } pour le useState
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!description || !amount) return;


        // On renvoie les données au parent qui s'occupera de l'appel API
        onAdd({ description, amount });

        // On vide les chps
        setDescription('');
        setAmount('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            {/* AJOUT : L'input pour la description (ex: Courses Carrefour) */}
            <input
                type='text' 
                placeholder='Description...'
                value={description} 
                onChange={(e) => setDescription(e.target.value)}
                style={{ flex: 2, padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            
            <input
                type='number' placeholder='€'
                value={amount} onChange={(e) => setAmount(e.target.value)}
                style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
            />
            <button type='submit' style={{ padding: '10px 20px', background: '#2563eb',
                color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
                    <PlusCircle size={20}/>
                </button>
        </form>
    );
}
export default ExpenseForm;