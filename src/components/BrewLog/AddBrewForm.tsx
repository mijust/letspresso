import { useState } from 'react';
import { Brew, CoffeeBean } from '../../models/types';
import '../shared/Form.css';

interface AddBrewFormProps {
  beans: CoffeeBean[];
  onAddBrew: (brew: Omit<Brew, 'id'>) => void;
}

const AddBrewForm = ({ beans, onAddBrew }: AddBrewFormProps) => {
  const [formData, setFormData] = useState({
    beanId: '',
    method: '',
    grindSize: '',
    coffeeWeight: 0,
    waterWeight: 0,
    waterTemperature: 90,
    brewTime: 180,
    rating: 3,
    notes: '',
    personalTastingNotes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBrew = {
      ...formData,
      date: new Date(),
      coffeeWeight: Number(formData.coffeeWeight),
      waterWeight: Number(formData.waterWeight),
      waterTemperature: Number(formData.waterTemperature),
      brewTime: Number(formData.brewTime),
      rating: Number(formData.rating),
      personalTastingNotes: formData.personalTastingNotes.split(',').map(note => note.trim()),
    };
    onAddBrew(newBrew);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Brew</h3>
      <select name="beanId" value={formData.beanId} onChange={handleChange} required>
        <option value="" disabled>Select a bean</option>
        {beans.map(bean => (
          <option key={bean.id} value={bean.id}>{bean.name}</option>
        ))}
      </select>
      <input name="method" value={formData.method} onChange={handleChange} placeholder="Brew Method" required />
      <input name="grindSize" value={formData.grindSize} onChange={handleChange} placeholder="Grind Size" />
      <input name="coffeeWeight" type="number" value={formData.coffeeWeight} onChange={handleChange} placeholder="Coffee Weight (g)" />
      <input name="waterWeight" type="number" value={formData.waterWeight} onChange={handleChange} placeholder="Water Weight (g)" />
      <input name="waterTemperature" type="number" value={formData.waterTemperature} onChange={handleChange} placeholder="Water Temp (°C)" />
      <input name="brewTime" type="number" value={formData.brewTime} onChange={handleChange} placeholder="Brew Time (s)" />
      <input name="rating" type="number" min="1" max="5" value={formData.rating} onChange={handleChange} />
      <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="General notes" />
      <textarea name="personalTastingNotes" value={formData.personalTastingNotes} onChange={handleChange} placeholder="Tasting notes (comma-separated)" />
      <button type="submit">Add Brew</button>
    </form>
  );
};

export default AddBrewForm;
