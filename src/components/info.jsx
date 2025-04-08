import React from 'react'
import FeatureCard from './FeatureCard';

function Info() {
  return (
    <section className="py-12 md:py-20"  id="about-section">
    <div className="container mx-auto px-4">
      <div className="mb-12 text-left"> 
        <p className="text-blue-600 pl-6 font-bold">Tout ce qu'il vous faut en un seul lieu !</p>
        <h1 className="text-2xl pl-6 md:text-3xl font-bold mt-1">
          Des outils puissants pour trouver les meilleurs artisans.
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        <FeatureCard
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
          }
          title="Recherche avancée"
          description="Trouvez facilement l'artisan idéal grâce à notre moteur de recherche avancé par métier, localisation et disponibilité."
        />
        <FeatureCard
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
              <path d="m9 12 2 2 4-4"></path>
            </svg>
          }
          title="Vérification de l'expérience"
          description="Tous nos artisans sont vérifiés et notés par la communauté pour garantir un service de qualité."
        />
        <FeatureCard
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
          }
          title="Messagerie facile"
          description="Communiquez directement avec les artisans via notre messagerie intégrée pour discuter de vos projets."
        />
      </div>
    </div>
  </section>
  )
}

export default Info;