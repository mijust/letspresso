import { useParams } from 'react-router-dom';
import { brews, coffeeBeans } from '../../data/db'; // We'll get the brew from here for now
import { Brew } from '../../models/types';

const BrewDetails = () => {
  const { id } = useParams<{ id: string }>();
  const brew = brews.find(b => b.id === id);

  if (!brew) {
    return <div>Brew not found</div>;
  }

  const getBeanName = (beanId: string) => {
    const bean = coffeeBeans.find(b => b.id === beanId);
    return bean ? bean.name : 'Unknown Bean';
  };

  return (
    <div>
      <h2>{brew.method} of {getBeanName(brew.beanId)}</h2>
      <p><strong>Date:</strong> {new Date(brew.date).toLocaleString()}</p>
      <p><strong>Grind Size:</strong> {brew.grindSize}</p>
      <p><strong>Coffee:</strong> {brew.coffeeWeight}g</p>
      <p><strong>Water:</strong> {brew.waterWeight}g</p>
      <p><strong>Water Temp:</strong> {brew.waterTemperature}°C</p>
      <p><strong>Time:</strong> {brew.brewTime}s</p>
      <p><strong>Rating:</strong> {brew.rating}/5</p>
      <p><strong>Notes:</strong> {brew.notes}</p>
      <p><strong>Tasting Notes:</strong> {brew.personalTastingNotes.join(', ')}</p>
    </div>
  );
};

export default BrewDetails;
