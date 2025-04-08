import React from 'react'
import Artisancard from './artisancard';
import { useNavigate } from 'react-router-dom';

import john from '../assets/What are the benefits of hiring a local electrician_.jpg'
function Artisans() {
    const artisans = [
        {
          name: "John doe smith",
          location: "Marseille, France",
          rating: 4.7,
          reviews: 42,
          badge: "Artisan Confirmé",
          badgeColor: "bg-black text-white",
          imageUrl: john,
          domains: ["Plomberie", "Chauffage"],
          description:
            "Artisan qualifié en plomberie et électricité avec plus de 10 ans d'expérience. Spécialisé dans les installations sanitaires, dépannages électriques.",
        },
        {
          name: "John doe smith",
          location: "Lyon, France",
          rating: 4.5,
          reviews: 38,
          badge: "Artisan Semi-pro",
          badgeColor: "bg-black text-white",
          imageUrl: john,
          domains: ["Plomberie", "Chauffage"],
          description:
            "Artisan qualifié en plomberie et électricité avec plus de 10 ans d'expérience. Spécialisé dans les installations sanitaires, dépannages électriques.",
        },
        {
          name: "John doe smith",
          location: "Algérie, Béjaïa",
          rating: 5.0,
          reviews: 50,
          badge: "Artisan Professionnel",
          badgeColor: "bg-black text-white",
          imageUrl: john,
          domains: ["Chauffage"],
          description:
            "Artisan qualifié en plomberie et électricité avec plus de 10 ans d'expérience. Spécialisé dans les installations sanitaires, dépannages électriques.",
        },
        {
          name: "John doe smith",
          location: "Paris, France",
          rating: 4.0,
          reviews: 35,
          badge: "Artisan Expert",
          badgeColor: "bg-black text-white",
          imageUrl: john,
          domains: ["Electricité", "Chauffage"],
          description:
            "Artisan qualifié en plomberie et électricité avec plus de 10 ans d'expérience. Spécialisé dans les installations sanitaires, dépannages électriques.",
        },
        {
          name: "John doe smith",
          location: "Algérie, Béjaïa",
          rating: 4.0,
          reviews: 28,
          badge: "Artisan Confirmé",
          badgeColor: "bg-black text-white",
          imageUrl: john,
          domains: ["Peinture"],
          description:
            "Artisan qualifié en plomberie et électricité avec plus de 10 ans d'expérience. Spécialisé dans les installations sanitaires, dépannages électriques.",
        },
        {
          name: "John doe smith",
          location: "Algérie, Béjaïa",
          rating: 4.0,
          reviews: 31,
          badge: "Artisan Fiable",
          badgeColor: "bg-black text-white",
          imageUrl: john,
          domains: ["Plomberie", "Chauffage"],
          description:
            "Artisan qualifié en plomberie et électricité avec plus de 10 ans d'expérience. Spécialisé dans les installations sanitaires, dépannages électriques.",
        },
      ];








      const navigate = useNavigate();

      const handleButtonClick = () => {
        navigate('/artisans');
      };












  return (
    <div className="container  bg-gray-100  px-4 py-8" id="home-section">
    <div className="flex justify-between items-center mb-2 pr-0">
      <div>
        <p className="text-blue-600 pl-6 font-bold">+1000 artisans qualifiés !</p>
        <h1 className="text-2xl md:text-3xl pl-6 font-bold">Découvrez un large réseau d'artisan</h1>
      </div>
      <div className="hidden sm:block">
        <button onClick={handleButtonClick}     
        className="inline-flex items-center text-gray-400 border-gray-400 justify-center rounded-[50px] text-sm font-medium 
        ring-offset-background transition-colors
         focus-visible:outline-none focus-visible:ring-2 
         focus-visible:ring-ring focus-visible:ring-offset-2
          disabled:pointer-events-none disabled:opacity-50
           border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3 py-1 ">
          Trouver un artisan
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ml-1 h-4 w-4"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
<div className='flex justify-center'>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {artisans.map((artisan, index) => (
        <Artisancard key={index} artisan={artisan} />
      ))}
    </div>
</div>
    
  </div>
  )
}

export default Artisans;