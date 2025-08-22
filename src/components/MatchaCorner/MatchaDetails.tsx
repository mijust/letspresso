import { useParams } from 'react-router-dom';
import { matchas } from '../../data/db'; // We'll get the matcha from here for now
import { Matcha } from '../../models/types';

const MatchaDetails = () => {
  const { id } = useParams<{ id: string }>();
  const matcha = matchas.find(m => m.id === id);

  if (!matcha) {
    return <div>Matcha not found</div>;
  }

  return (
    <div>
      <h2>{matcha.name} by {matcha.brand}</h2>
      <p><strong>Origin:</strong> {matcha.origin}</p>
      <p><strong>Cultivar:</strong> {matcha.cultivar}</p>
      <p><strong>Purchase Date:</strong> {new Date(matcha.purchaseDate).toLocaleDateString()}</p>
      <p><strong>Notes:</strong> {matcha.notes}</p>
    </div>
  );
};

export default MatchaDetails;
