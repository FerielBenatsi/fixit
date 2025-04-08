import './Style/globale.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Recherche from './pages/recherche';
import Acceuil from './pages/acceuil';
function App() {
  return (
    <div>
    <Routes>
        <Route path="/" element={<Acceuil/>} />
        <Route path="/artisans" element={<Recherche/>} />
      </Routes>
    </div>
  );
}



export default App;