import { useNavigate } from 'react-router-dom';
import { CoffeeBean } from '../../models/types';
import '../shared/Card.css';

interface BeanListProps {
  beans: CoffeeBean[];
}

const BeanList = ({ beans }: BeanListProps) => {
  const navigate = useNavigate();

  const handleBeanClick = (beanId: string) => {
    navigate(`/beans/${beanId}`);
  };

  return (
    <div>
      <h2>My Coffee Beans</h2>
      <ul className="card-list">
        {beans.map((bean: CoffeeBean) => (
          <li key={bean.id} onClick={() => handleBeanClick(bean.id)} className="card">
            <h3>{bean.name}</h3>
            <p>{bean.roaster}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BeanList;
