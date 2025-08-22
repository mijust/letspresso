import { useParams } from 'react-router-dom';
import { coffeeBeans } from '../../data/db'; // We'll get the bean from here for now
import { CoffeeBean } from '../../models/types';

const BeanDetails = () => {
  const { id } = useParams<{ id: string }>();
  const bean = coffeeBeans.find(b => b.id === id);

  if (!bean) {
    return <div>Bean not found</div>;
  }

  return (
    <div>
      <h2>{bean.name}</h2>
      <p><strong>Roaster:</strong> {bean.roaster}</p>
      <p><strong>Origin:</strong> {bean.origin}</p>
      <p><strong>Variety:</strong> {bean.variety}</p>
      <p><strong>Processing:</strong> {bean.processing}</p>
      <p><strong>Roast Date:</strong> {new Date(bean.roastDate).toLocaleDateString()}</p>
      <p><strong>Purchase Date:</strong> {new Date(bean.purchaseDate).toLocaleDateString()}</p>
      <p><strong>Purchase Location:</strong> {bean.purchaseLocation}</p>
      <p><strong>Price:</strong> ${bean.price}</p>
      <p><strong>Amount:</strong> {bean.amount}g</p>
      <p><strong>Tasting Notes:</strong> {bean.officialTastingNotes.join(', ')}</p>
    </div>
  );
};

export default BeanDetails;
