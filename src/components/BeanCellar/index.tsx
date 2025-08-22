import { useState } from 'react';
import BeanList from './BeanList';
import AddBeanForm from './AddBeanForm';
import { coffeeBeans as initialBeans } from '../../data/db';
import { CoffeeBean } from '../../models/types';

const BeanCellar = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [beans, setBeans] = useState<CoffeeBean[]>(initialBeans);

  const handleAddBean = (newBeanData: Omit<CoffeeBean, 'id'>) => {
    const newBean: CoffeeBean = {
      ...newBeanData,
      id: `bean-${Date.now()}`, // simple id generation
    };
    setBeans(prevBeans => [...prevBeans, newBean]);
    setShowAddForm(false);
  };

  return (
    <div>
      <h1>Bohnenkeller</h1>
      <button onClick={() => setShowAddForm(!showAddForm)}>
        {showAddForm ? 'Cancel' : 'Add New Bean'}
      </button>
      {showAddForm && <AddBeanForm onAddBean={handleAddBean} />}
      <BeanList beans={beans} />
    </div>
  );
};

export default BeanCellar;
