import { useNavigate } from 'react-router-dom';
import { Matcha } from '../../models/types';
import '../shared/Card.css';

interface MatchaListProps {
  matchas: Matcha[];
}

const MatchaList = ({ matchas }: MatchaListProps) => {
  const navigate = useNavigate();

  const handleMatchaClick = (matchaId: string) => {
    navigate(`/matcha/${matchaId}`);
  };

  return (
    <div>
      <h2>My Matchas</h2>
      <ul className="card-list">
        {matchas.map((matcha: Matcha) => (
          <li key={matcha.id} onClick={() => handleMatchaClick(matcha.id)} className="card">
            <h3>{matcha.name}</h3>
            <p>{matcha.brand}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MatchaList;
