import { useState, useRef, useEffect } from "react";
import { Plus, Trash2, Filter } from "lucide-react";

const ArtisansManagement = () => {
  // Mock data
  const artisans = [
    { id: 1, name: "Jean Dupont", specialty: "Plombier", rating: 4.8, city: "Paris", status: "Disponible" },
    { id: 2, name: "Marie Laurent", specialty: "Électricien", rating: 4.5, city: "Lyon", status: "Occupé" },
    { id: 3, name: "Pierre Martin", specialty: "Menuisier", rating: 4.7, city: "Marseille", status: "Disponible" },
    { id: 4, name: "Sophie Dubois", specialty: "Peintre", rating: 4.6, city: "Toulouse", status: "Occupé" },
    { id: 5, name: "Thomas Leroy", specialty: "Maçon", rating: 4.9, city: "Bordeaux", status: "Disponible" },
    { id: 6, name: "Claire Moreau", specialty: "Plombier", rating: 4.3, city: "Nice", status: "Disponible" },
    { id: 7, name: "Lucas Girard", specialty: "Électricien", rating: 4.7, city: "Lille", status: "Occupé" },
    { id: 8, name: "Emma Petit", specialty: "Menuisier", rating: 4.5, city: "Strasbourg", status: "Disponible" },
  ];

  // Extraire les catégories uniques
  const categories = ["Tous", ...new Set(artisans.map((artisan) => artisan.specialty))];

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [showFilters, setShowFilters] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedArtisan, setSelectedArtisan] = useState(null);

  // Refs pour les dialogues
  const addDialogRef = useRef(null);
  const deleteDialogRef = useRef(null);

  // Gestion du clic en dehors des dialogues
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isAddDialogOpen && addDialogRef.current && !addDialogRef.current.contains(event.target)) {
        setIsAddDialogOpen(false);
      }
      if (isDeleteDialogOpen && deleteDialogRef.current && !deleteDialogRef.current.contains(event.target)) {
        setIsDeleteDialogOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAddDialogOpen, isDeleteDialogOpen]);

  // Filtrer les artisans par recherche et catégorie
  const filteredArtisans = artisans.filter((artisan) => {
    const matchesSearch =
      artisan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artisan.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      artisan.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = activeCategory === "Tous" || artisan.specialty === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const handleDeleteClick = (artisan) => {
    setSelectedArtisan(artisan);
    setIsDeleteDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl  bg-gray-50">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Artisans</h2>
       
      </div>

      <div className="bg-white rounded-xl shadow-sm border-b border-gray-200">
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-800">Liste des Artisans</h3>
          <p className="text-sm text-gray-500 mt-1">Gérez les artisans enregistrés dans le système.</p>
          
          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Rechercher un artisan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded-lg border ${showFilters ? "bg-gray-100 border-gray-300" : "border-gray-300"} hover:bg-gray-50 transition-colors`}
              >
                <Filter className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {showFilters && (
              <div className="flex flex-wrap gap-2 pt-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1 text-sm rounded-full ${
                      activeCategory === category
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    } transition-colors`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto p-3">
          <table className="w-full">
            <thead className="bg-gray-50 border-t border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Spécialité</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Évaluation</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ville</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredArtisans.length > 0 ? (
                filteredArtisans.map((artisan) => (
                  <tr key={artisan.id} className="hover:bg-gray-50">
                    <td className="px-6 py-2 whitespace-nowrap font-medium text-gray-900">{artisan.name}</td>
                    <td className="px-6 py-2 whitespace-nowrap text-gray-600">{artisan.specialty}</td>
                    <td className="px-6 py-2 whitespace-nowrap text-gray-600">{artisan.rating}/5</td>
                    <td className="px-6 py-2 whitespace-nowrap text-gray-600">{artisan.city}</td>
                    <td className="px-6 py-2 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          artisan.status === "Disponible"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {artisan.status}
                      </span>
                    </td>
                    <td className="px-6 py-2 whitespace-nowrap text-right">
                      <button
                        onClick={() => handleDeleteClick(artisan)}
                        className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-24 text-center text-gray-500">
                    Aucun artisan trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Artisan Dialog */}
      {isAddDialogOpen && (
        <div 
          style={{
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(107, 114, 128, 0.5)',
          }}
          className="fixed inset-0 flex items-center justify-center p-4 z-50"
        >
          <div 
            ref={addDialogRef}
            className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800">Ajouter un Nouvel Artisan</h3>
              <p className="text-sm text-gray-500 mt-1">
                Remplissez les informations pour ajouter un nouvel artisan au système.
              </p>
              
              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
                
                <div>
                  <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">
                    Spécialité
                  </label>
                  <input
                    type="text"
                    id="specialty"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
                
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                    Ville
                  </label>
                  <input
                    type="text"
                    id="city"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>
              
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setIsAddDialogOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => setIsAddDialogOpen(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {isDeleteDialogOpen && selectedArtisan && (
        <div 
          style={{
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(107, 114, 128, 0.5)',
          }}
          className="fixed inset-0 flex items-center justify-center p-4 z-50"
        >
          <div 
            ref={deleteDialogRef}
            className="bg-white rounded-lg shadow-xl max-w-md w-full"
          >
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800">Confirmer la suppression</h3>
              <p className="text-sm text-gray-500 mt-1">
                Êtes-vous sûr de vouloir supprimer l'artisan {selectedArtisan.name} ? Cette action est irréversible.
              </p>
              
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setIsDeleteDialogOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => setIsDeleteDialogOpen(false)}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtisansManagement;