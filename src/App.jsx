import './Style/globale.css'
import { Routes, Route } from 'react-router-dom'
import Recherche from './pages/recherche'
import Acceuil from './pages/acceuil'
import Admindashbord from './pages/admindashbord'
import Artisandashbord from './pages/Artisandashbord';
import Clientdashbord from './pages/Clientdashbors'
function App() {
  return (
    <Routes>
      <Route path="/" element={<Acceuil />} />
      <Route path="/artisans" element={<Recherche />} />
      <Route path="/dashbordclient" element={<Clientdashbord/>} /> 
      <Route path="/dashbordartisan" element={<Artisandashbord/>} /> 
      <Route path="/dashbordadmin" element={<Admindashbord />}>
        
       
      </Route>
    </Routes>
  )
}

export default App