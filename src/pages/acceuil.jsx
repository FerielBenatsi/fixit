
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '../components/navbar';
import Header from '../components/header';
import Artisans from '../components/artisans';
import Info from '../components/info';
import Footer from '../components/footer';
import TestimonialsSection from '../components/TestimonialsSection';
function Acceuil() {
  
  return (
    
      <div>
        <Header/>
        <Artisans/>
        <Info/>
        <TestimonialsSection/>
        <Footer/>
      </div>
    
  );
}



export default Acceuil;