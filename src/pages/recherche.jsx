import React, { useState } from "react";
import NavBar from '../components/navbar';
import ArtisanCard2 from '../components/artisancard2';
import ArtisanProfile from '../components/Modals/Profil';
import john from '../assets/What are the benefits of hiring a local electrician_.jpg';
import travail from '../assets/Agence de Nantes-Nord à La Chapelle sur Erdre - Optimisez le coût et le délai de vos travaux.jpg'
import { useSearchParams } from 'react-router-dom';

// Données complètes des artisans
const artisans = [
  {
    id: 1,
    name: "John Doe Smith",
    location: "Bejaia, Algerie",
    note: 4.7,
    
    badge: "Artisan Professionnel",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Chauffage"],
    
    phone: "06 12 34 56 78",
    email: "john.smith@example.com",
    portfolio: [
      {
        id: 1,
        title: "Installation chauffage central",
        description: "Installation complète d'un système de chauffage central pour une maison de 150m2.",
        images: [travail, travail],
        category: "Chauffage",
        date: "2023-10-15",
      },
      {
        id: 2,
        title: "Installation chauffage central",
        description: "Installation complète d'un système de chauffage central pour une maison de 150m2.",
        images: [travail],
        category: "Chauffage",
        date: "2023-10-15",
      }
    ], availability: [
      { day: "Lundi", hours: "8h00 - 17h00" },
      { day: "Mardi", hours: "8h00 - 17h00" },
      { day: "Mercredi", hours: "8h00 - 12h00" },
      { day: "Jeudi", hours: "8h00 - 17h00" },
      { day: "Vendredi", hours: "8h00 - 17h00" },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Artisan spécialisé en systèmes de chauffage avec plus de 15 ans d'expérience. Certifié Gaz et Électricité.",
  },
  {
    id: 2,
    name: "Marie Laurent",
    location: "Oran, Algerie",
    note: 5,
    
    badge: "Artisan Confirmé",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Plomberie"],
  
    phone: "06 98 76 54 32",
    email: "marie.laurent@example.com",
    portfolio: [
      {
        id: 1,
        title: "Rénovation salle de bain",
        description: "Rénovation complète d'une salle de bain avec pose de carrelage et installation sanitaire.",
        images: [travail],
        category: "Plomberie",
        date: "2023-08-20",
      },
    ],
    availability: [
      { day: "Lundi", hours: "8h00 - 17h00" },
      { day: "Mardi", hours: "8h00 - 17h00" },
      { day: "Mercredi", hours: "8h00 - 12h00" },
      { day: "Jeudi", hours: "8h00 - 17h00" },
      { day: "Vendredi", hours: "8h00 - 17h00" },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Plombière qualifiée spécialisée dans les rénovations de salles de bain et les dépannages urgents.",
  },
  {
    id: 3,
    name: "Pierre Martin",
    location: "Alger, Algerie",
    note: 4.5,
   
    badge: "Artisan Fiable",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Peinture"],
   
    phone: "06 45 67 89 01",
    email: "pierre.martin@example.com",
    portfolio: [
      {
        id: 1,
        title: "Peinture appartement",
        description: "Peinture complète d'un appartement de 3 pièces avec préparation des surfaces.",
        images: [travail],
        category: "Peinture",
        date: "2023-09-10",
      },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Peintre professionnel avec une expertise en finitions intérieures et extérieures de haute qualité.",
  },
  {
    id: 4,
    name: "Sophie Blanc",
    location: "Tizi Ouzou, Algerie",
    note: 4.8,
 
    badge: "Artisan Expert",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Electricité"],
    
    phone: "06 23 45 67 89",
    email: "sophie.blanc@example.com",
    portfolio: [
      {
        id: 1,
        title: "Mise aux normes électriques",
        description: "Mise aux normes complète d'une maison ancienne avec tableau électrique neuf.",
        images: [travail],
        category: "Electricité",
        date: "2023-07-05",
      },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Électricienne expérimentée spécialisée dans les mises aux normes et les installations résidentielles.",
  },
  {
    id: 5,
    name: "Thomas Petit",
    location: "Constantine, Algerie",
    note: 4.2,
   
    badge: "Artisan Confirmé",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Jardinage"],
 
    phone: "06 78 90 12 34",
    email: "thomas.petit@example.com",
    portfolio: [
      {
        id: 1,
        title: "Aménagement paysager",
        description: "Création d'un jardin paysager avec plantation d'arbustes et installation d'un système d'arrosage.",
        images: [travail],
        category: "Jardinage",
        date: "2023-06-15",
      },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Jardinier paysagiste créatif avec une approche écologique et durable des espaces verts.",
  },
  {
    id: 6,
    name: "Karim Benali",
    location: "Annaba, Algerie",
    note: 4.9,
    
    badge: "Artisan Expert",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Menuiserie"],
    
    phone: "06 56 78 90 12",
    email: "karim.benali@example.com",
    portfolio: [
      {
        id: 1,
        title: "Fabrication sur mesure",
        description: "Fabrication et pose de meubles de cuisine en bois massif sur mesure.",
        images: [travail],
        category: "Menuiserie",
        date: "2023-11-02",
      },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Menuisier artisan spécialisé dans le travail du bois massif et les créations sur mesure.",
  },
  {
    id: 7,
    name: "Amel Kaci",
    location: "Bejaia, Algerie",
    note: 4.6,
   
    badge: "Artisan Professionnel",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Plomberie", "Chauffage"],
  
    phone: "06 34 56 78 90",
    email: "amel.kaci@example.com",
    portfolio: [
      {
        id: 1,
        title: "Installation chauffe-eau",
        description: "Remplacement et installation d'un chauffe-eau solaire avec raccordement complet.",
        images: [travail],
        category: "Plomberie",
        date: "2023-04-18",
      },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Spécialiste en installations sanitaires et systèmes de chauffage écologiques.",
  },
  {
    id: 8,
    name: "Youssef Zidane",
    location: "Alger, Algerie",
    note: 4.0,
  
    badge: "Artisan Semi-pro",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Maçonnerie"],

    phone: "06 90 12 34 56",
    email: "youssef.zidane@example.com",
    portfolio: [
      {
        id: 1,
        title: "Extension maison",
        description: "Construction d'une extension de 30m2 avec fondations et toiture.",
        images: [travail],
        category: "Maçonnerie",
        date: "2023-03-12",
      },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Maçon polyvalent pour petits et moyens travaux de construction et rénovation.",
  },
  {
    id: 9,
    name: "Leila Boukari",
    location: "Tlemcen, Algerie",
    note: 4.3,
  
    badge: "Artisan Confirmé",
    badgeColor: "bg-black text-white",
    imageUrl: john,
    domains: ["Peinture", "Décoration"],
 
    phone: "06 67 89 01 23",
    email: "leila.boukari@example.com",
    portfolio: [
      {
        id: 1,
        title: "Décoration intérieure",
        description: "Peinture et décoration complète d'une villa avec effets spéciaux et finitions haut de gamme.",
        images: [travail],
        category: "Décoration",
        date: "2023-09-28",
      },
    ],
    comments: [
      {
        rating: 5,
        comment: "Très bon travail !",
        author: "Alice",
        date: "2023-02-01"
      },
      {
        rating: 4,
        comment: "Satisfait dans l'ensemble.",
        author: "Bob",
        date: "2023-03-01"
      }
    ],
    description: "Artiste peintre et décoratrice d'intérieur avec un sens aigu du détail et des finitions.",
  }
];

// Extraction des valeurs uniques pour les filtres
const regions = [...new Set(artisans.map((a) => a.location))];
const categories = [...new Set(artisans.flatMap((a) => a.domains))];

export default function ArtisansPage() {

  const [searchParams] = useSearchParams();

  // États pour les filtres
  const [selectedRegions, setSelectedRegions] = useState(
    searchParams.get('region') ? [searchParams.get('region')] : []
  );
  
  const [selectedCategories, setSelectedCategories] = useState(
    searchParams.get('category') ? [searchParams.get('category')] : []
  );
  
  const [minRating, setMinRating] = useState(
    Number(searchParams.get('note')) || 0
  );


  // Fonctions pour gérer les changements de filtres
  const handleRegionChange = (region) => {
    setSelectedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]
    );
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleRatingChange = (note) => {
    setMinRating(note === minRating ? 0 : note);
  };

  // Filtrer les artisans selon les critères sélectionnés
  const filteredArtisans = artisans.filter((artisan) => {
    const matchesRegion = selectedRegions.length === 0 || 
      selectedRegions.includes(artisan.location);
      
    const matchesCategory = selectedCategories.length === 0 || 
      artisan.domains.some(domain => selectedCategories.includes(domain));
      
    const matchesRating = artisan.note >= minRating;
    
    return matchesRegion && matchesCategory && matchesRating;
  });

  return (
    <>
      <NavBar />
      <div className="container mx-auto px-4 py-8 pt-32 md:pt-24">
        <h1 className="text-3xl font-bold mb-8">Nos Artisans</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar avec filtres */}
          <div className="w-full md:w-64 shrink-0">
            <div className="sticky top-24 bg-white rounded-lg border-gray-400 p-4 shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Filtres</h2>

              {/* Filtre par région */}
              <div className="mb-4">
                <h3 className="text-lg font-medium mb-2">Région</h3>
                <div className="space-y-2">
                  {regions.map((region) => (
                    <label key={region} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={selectedRegions.includes(region)}
                        onChange={() => handleRegionChange(region)}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm">{region}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filtre par catégorie */}
              <div className="mb-4">
                <h3 className="text-lg font-medium mb-2">Catégorie</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => handleCategoryChange(category)}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Filtre par note */}
              <div className="mb-4">
                <h3 className="text-lg font-medium mb-2">Note minimale</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((note) => (
                    <label key={note} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={minRating === note}
                        onChange={() => handleRatingChange(note)}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm">{note} étoiles et plus</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
                onClick={() => {
                  setSelectedRegions([]);
                  setSelectedCategories([]);
                  setMinRating(0);
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          </div>

          {/* Liste des artisans */}
          <div className="flex-1">
            <div className="mb-4">
              <p className="text-gray-500">{filteredArtisans.length} artisans trouvés</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {filteredArtisans.map((artisan) => (
                <ArtisanCard2 
                  key={artisan.id} 
                  artisan={artisan}
          
                />
              ))}
            </div>

            {filteredArtisans.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-gray-500">
                  Aucun artisan ne correspond à vos critères de recherche.
                </p>
                <button
                  className="mt-2 text-blue-600 hover:underline"
                  onClick={() => {
                    setSelectedRegions([]);
                    setSelectedCategories([]);
                    setMinRating(0);
                  }}
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
 
    </>
  );
}