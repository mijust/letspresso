import { useState } from 'react';
import { Matcha } from '../../models/types';
import '../shared/Form.css';

interface AddMatchaFormProps {
  onAddMatcha: (matcha: Omit<Matcha, 'id'>) => void;
}

const AddMatchaForm = ({ onAddMatcha }: AddMatchaFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    origin: '',
    cultivar: '',
    purchaseDate: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMatcha = {
      ...formData,
      purchaseDate: new Date(formData.purchaseDate),
    };
    onAddMatcha(newMatcha);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Matcha</h3>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
      <input name="brand" value={formData.brand} onChange={handleChange} placeholder="Brand" required />
      <input name="origin" value={formData.origin} onChange={handleChange} placeholder="Origin" />
      <input name="cultivar" value={formData.cultivar} onChange={handleChange} placeholder="Cultivar" />
      <input name="purchaseDate" type="date" value={formData.purchaseDate} onChange={handleChange} />
      <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="Notes" />
      <button type="submit">Add Matcha</button>
    </form>
  );
};

export default AddMatchaForm;
