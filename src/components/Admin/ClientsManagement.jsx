import { useState, useRef, useEffect } from "react";
import { Trash2 } from "lucide-react";

const ClientsManagement = () => {
  // Mock data
  const clients = [
    { id: 1, name: "Émilie Bernard", email: "emilie@example.com", city: "Paris", recruitedArtisans: 3 },
    { id: 2, name: "Lucas Petit", email: "lucas@example.com", city: "Lyon", recruitedArtisans: 1 },
    { id: 3, name: "Camille Roux", email: "camille@example.com", city: "Marseille", recruitedArtisans: 2 },
    { id: 4, name: "Antoine Moreau", email: "antoine@example.com", city: "Toulouse", recruitedArtisans: 0 },
    { id: 5, name: "Julie Girard", email: "julie@example.com", city: "Bordeaux", recruitedArtisans: 4 },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const modalRef = useRef(null);

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Fermer le modal quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setIsDeleteDialogOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="p-6 max-w-7xl bg-gray-50">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Clients</h2>
      </div>

      <div className="bg-white rounded-xl shadow-sm border-b border-gray-200 overflow-hidden">
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-800">Liste des Clients</h3>
          <p className="text-sm text-gray-500 mt-1">Gérez les clients enregistrés dans le système.</p>
          
          <div className="mt-4">
            <input
              type="text"
              placeholder="Rechercher un client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto p-3">
          <table className="w-full">
            <thead className="bg-gray-50 border-t border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ville</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Artisans recrutés</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{client.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{client.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">{client.city}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span
                        className={`font-medium ${client.recruitedArtisans > 0 ? "text-green-600" : "text-gray-500"}`}
                      >
                        {client.recruitedArtisans}
                      </span>
                      {client.recruitedArtisans > 0 && (
                        <span className="ml-1 text-xs text-gray-500">
                          {client.recruitedArtisans === 1 ? "artisan" : "artisans"}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button
                      onClick={() => {
                        setSelectedClient(client);
                        setIsDeleteDialogOpen(true);
                      }}
                      className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {isDeleteDialogOpen && (
        <div 
        style={{
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(107, 114, 128, 0.5)',
          }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
        >
          <div 
            ref={modalRef}
            className="bg-white rounded-lg shadow-xl max-w-md w-full"
          >
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800">Confirmer la suppression</h3>
              <p className="text-sm text-gray-500 mt-1">
                Êtes-vous sûr de vouloir supprimer le client {selectedClient?.name} ? Cette action est irréversible.
              </p>
              
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setIsDeleteDialogOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => {
                    // Ajoutez ici votre logique de suppression
                    setIsDeleteDialogOpen(false);
                  }}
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

export default ClientsManagement;