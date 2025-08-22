import { useState } from 'react';
import { CoffeeBean } from '../../models/types';
import '../shared/Form.css';

interface AddBeanFormProps {
  onAddBean: (bean: Omit<CoffeeBean, 'id'>) => void;
}

const AddBeanForm = ({ onAddBean }: AddBeanFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    roaster: '',
    origin: '',
    variety: '',
    processing: '',
    roastDate: '',
    officialTastingNotes: '',
    purchaseDate: '',
    purchaseLocation: '',
    price: 0,
    amount: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBean = {
      ...formData,
      roastDate: new Date(formData.roastDate),
      purchaseDate: new Date(formData.purchaseDate),
      officialTastingNotes: formData.officialTastingNotes.split(',').map(note => note.trim()),
      price: Number(formData.price),
      amount: Number(formData.amount),
    };
    onAddBean(newBean);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Bean</h3>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
      <input name="roaster" value={formData.roaster} onChange={handleChange} placeholder="Roaster" required />
      <input name="origin" value={formData.origin} onChange={handleChange} placeholder="Origin" />
      <input name="variety" value={formData.variety} onChange={handleChange} placeholder="Variety" />
      <input name="processing" value={formData.processing} onChange={handleChange} placeholder="Processing" />
      <input name="roastDate" type="date" value={formData.roastDate} onChange={handleChange} />
      <input name="purchaseDate" type="date" value={formData.purchaseDate} onChange={handleChange} />
      <textarea name="officialTastingNotes" value={formData.officialTastingNotes} onChange={handleChange} placeholder="Tasting notes (comma-separated)" />
      <input name="purchaseLocation" value={formData.purchaseLocation} onChange={handleChange} placeholder="Purchase Location" />
      <input name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Price" />
      <input name="amount" type="number" value={formData.amount} onChange={handleChange} placeholder="Amount (g)" />
      <button type="submit">Add Bean</button>
    </form>
  );
};

export default AddBeanForm;
