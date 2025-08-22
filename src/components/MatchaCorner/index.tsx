import { useState } from 'react';
import MatchaList from './MatchaList';
import AddMatchaForm from './AddMatchaForm';
import { matchas as initialMatchas } from '../../data/db';
import { Matcha } from '../../models/types';

const MatchaCorner = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [matchas, setMatchas] = useState<Matcha[]>(initialMatchas);

  const handleAddMatcha = (newMatchaData: Omit<Matcha, 'id'>) => {
    const newMatcha: Matcha = {
      ...newMatchaData,
      id: `matcha-${Date.now()}`, // simple id generation
    };
    setMatchas(prevMatchas => [...prevMatchas, newMatcha]);
    setShowAddForm(false);
  };

  return (
    <div>
      <h1>Matcha-Ecke</h1>
      <button onClick={() => setShowAddForm(!showAddForm)}>
        {showAddForm ? 'Cancel' : 'Add New Matcha'}
      </button>
      {showAddForm && <AddMatchaForm onAddMatcha={handleAddMatcha} />}
      <MatchaList matchas={matchas} />
    </div>
  );
};

export default MatchaCorner;
