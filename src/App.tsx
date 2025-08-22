import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

import BeanCellar from './components/BeanCellar';
import BeanDetails from './components/BeanCellar/BeanDetails';
import BrewLog from './components/BrewLog';
import BrewDetails from './components/BrewLog/BrewDetails';
import MatchaCorner from './components/MatchaCorner';
import MatchaDetails from './components/MatchaCorner/MatchaDetails';

// Placeholder components
const Home = () => <h1>Welcome to Beanfolio</h1>;

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/beans">Bohnenkeller</Link>
          </li>
          <li>
            <Link to="/brews">Brüh-Logbuch</Link>
          </li>
          <li>
            <Link to="/matcha">Matcha-Ecke</Link>
          </li>
        </ul>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/beans" element={<BeanCellar />} />
          <Route path="/beans/:id" element={<BeanDetails />} />
          <Route path="/brews" element={<BrewLog />} />
          <Route path="/brews/:id" element={<BrewDetails />} />
          <Route path="/matcha" element={<MatchaCorner />} />
          <Route path="/matcha/:id" element={<MatchaDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
