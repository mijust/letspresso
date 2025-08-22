import { useState } from 'react';
import BrewList from './BrewList';
import AddBrewForm from './AddBrewForm';
import { brews as initialBrews, coffeeBeans } from '../../data/db';
import { Brew } from '../../models/types';

const BrewLog = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [brews, setBrews] = useState<Brew[]>(initialBrews);

  const handleAddBrew = (newBrewData: Omit<Brew, 'id'>) => {
    const newBrew: Brew = {
      ...newBrewData,
      id: `brew-${Date.now()}`, // simple id generation
    };
    setBrews(prevBrews => [...prevBrews, newBrew]);
    setShowAddForm(false);
  };

  return (
    <div>
      <h1>Brüh-Logbuch</h1>
      <button onClick={() => setShowAddForm(!showAddForm)}>
        {showAddForm ? 'Cancel' : 'Add New Brew'}
      </button>
      {showAddForm && <AddBrewForm beans={coffeeBeans} onAddBrew={handleAddBrew} />}
      <BrewList brews={brews} />
    </div>
  );
};

export default BrewLog;
