import { useNavigate } from 'react-router-dom';
import { coffeeBeans } from '../../data/db';
import { Brew } from '../../models/types';
import '../shared/Card.css';

interface BrewListProps {
  brews: Brew[];
}

const BrewList = ({ brews }: BrewListProps) => {
  const navigate = useNavigate();

  const getBeanName = (beanId: string) => {
    const bean = coffeeBeans.find(b => b.id === beanId);
    return bean ? bean.name : 'Unknown Bean';
  };

  const handleBrewClick = (brewId: string) => {
    navigate(`/brews/${brewId}`);
  };

  return (
    <div>
      <h2>My Brews</h2>
      <ul className="card-list">
        {brews.map((brew: Brew) => (
          <li key={brew.id} onClick={() => handleBrewClick(brew.id)} className="card">
            <h3>{brew.method}</h3>
            <p>{getBeanName(brew.beanId)}</p>
            <p>{new Date(brew.date).toLocaleDateString()}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BrewList;
