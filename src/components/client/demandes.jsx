import { useState } from "react";
import { Calendar } from "lucide-react";

export default function RequestsSection() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      artisanName: "Jean Dupont",
      specialty: "Plombier",
      service: "Réparation fuite salle de bain",
      description: "Fuite sous le lavabo de la salle de bain à réparer rapidement.",
      date: "2025-04-20",
      status: "pending",
      needsQuote: true,
      quote: null,
      appointment: null,
    },
    {
      id: 2,
      artisanName: "Sophie Martin",
      specialty: "Électricienne",
      service: "Installation prises électriques",
      description: "Installation de 3 nouvelles prises électriques dans le salon.",
      date: "2025-04-18",
      status: "accepted",
      needsQuote: true,
      quote: {
        amount: 180,
        details: "Inclut le matériel et la main d'œuvre pour l'installation de 3 prises électriques.",
      },
      appointment: {
        date: "2025-05-10",
        time: "14:00",
      },
    },
    {
      id: 3,
      artisanName: "Pierre Leroy",
      specialty: "Menuisier",
      service: "Fabrication étagères sur mesure",
      description: "Fabrication et installation d'étagères sur mesure pour le salon.",
      date: "2025-04-15",
      status: "rejected",
      needsQuote: false,
      quote: null,
      appointment: null,
    },
    {
      id: 4,
      artisanName: "Marie Petit",
      specialty: "Peintre",
      service: "Peinture salon et salle à manger",
      description: "Peinture complète du salon et de la salle à manger, environ 40m².",
      date: "2025-04-12",
      status: "accepted",
      needsQuote: true,
      quote: {
        amount: 950,
        details: "Inclut la préparation des murs, la peinture et le matériel pour 40m².",
      },
      appointment: {
        date: "2025-05-15",
        time: "09:00",
      },
    },
  ]);

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isQuoteDialogOpen, setIsQuoteDialogOpen] = useState(false);
  const [isAppointmentDialogOpen, setIsAppointmentDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("pending");

  const handleViewQuote = (request) => {
    setSelectedRequest(request);
    setIsQuoteDialogOpen(true);
  };

  const handleViewAppointment = (request) => {
    setSelectedRequest(request);
    setIsAppointmentDialogOpen(true);
  };

  const handleAcceptQuote = () => {
    setIsQuoteDialogOpen(false);
    alert(`Devis accepté pour ${selectedRequest.service} avec ${selectedRequest.artisanName}`);
  };

  const handleCancelRequest = (requestId) => {
    if (confirm("Êtes-vous sûr de vouloir annuler cette demande ?")) {
      setRequests(requests.filter((req) => req.id !== requestId));
      alert("Demande annulée avec succès");
    }
  };

  const pendingRequests = requests.filter((req) => req.status === "pending");
  const acceptedRequests = requests.filter((req) => req.status === "accepted");
  const rejectedRequests = requests.filter((req) => req.status === "rejected");

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6 ">Mes demandes de recrutement</h1>

      {/* Onglets */}
      <div className="flex bg-gray-200 p-1 mb-6 w-fit">
        <button
          className={`py-2 px-4 font-medium ${activeTab === "pending" ? "bg-white" : "text-gray-500"}`}
          onClick={() => setActiveTab("pending")}
        >
          En attente <span className="ml-2 bg-gray-200 text-gray-800 rounded-full px-2 py-1 text-xs">{pendingRequests.length}</span>
        </button>
        <button
          className={`py-2 px-4 font-medium ${activeTab === "accepted" ? "bg-white" : "text-gray-500"}`}
          onClick={() => setActiveTab("accepted")}
        >
          Acceptées <span className="ml-2 bg-gray-200 text-gray-800 rounded-full px-2 py-1 text-xs">{acceptedRequests.length}</span>
        </button>
        <button
          className={`py-2 px-4 font-medium ${activeTab === "rejected" ? "bg-white" : "text-gray-500"}`}
          onClick={() => setActiveTab("rejected")}
        >
          Refusées <span className="ml-2 bg-gray-200 text-gray-800 rounded-full px-2 py-1 text-xs">{rejectedRequests.length}</span>
        </button>
      </div>

      {/* Contenu des onglets */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* En attente */}
        {activeTab === "pending" && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Demandes en attente</h2>
            {pendingRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artisan</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spécialité</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Devis</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pendingRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{request.artisanName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.specialty}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{formatDate(request.date)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.needsQuote ? "Oui" : "Non"}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button
                            onClick={() => handleCancelRequest(request.id)}
                            className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                          >
                            Annuler
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">Aucune demande en attente</div>
            )}
          </div>
        )}

        {/* Acceptées */}
        {activeTab === "accepted" && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Demandes acceptées</h2>
            {acceptedRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artisan</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Devis</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rendez-vous</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {acceptedRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{request.artisanName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {request.quote ? (
                            <button
                              onClick={() => handleViewQuote(request)}
                              className="text-blue-600 hover:text-blue-800 hover:underline"
                            >
                              Voir devis ({request.quote.amount} €)
                            </button>
                          ) : (
                            "N/A"
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {request.appointment ? (
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-blue-500" />
                              <span>
                                {formatDate(request.appointment.date)} à {request.appointment.time}
                              </span>
                            </div>
                          ) : (
                            "Non programmé"
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          {request.appointment && (
                            <button
                              onClick={() => handleViewAppointment(request)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                              title="Voir rendez-vous"
                            >
                              <Calendar className="w-5 h-5" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">Aucune demande acceptée</div>
            )}
          </div>
        )}

        {/* Refusées */}
        {activeTab === "rejected" && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Demandes refusées</h2>
            {rejectedRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artisan</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spécialité</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {rejectedRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{request.artisanName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.specialty}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{formatDate(request.date)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">Aucune demande refusée</div>
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      {/* Modal Devis */}
      {isQuoteDialogOpen && selectedRequest && selectedRequest.quote && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Détails du devis</h2>
              <p className="text-gray-600 mt-1">
                {selectedRequest.artisanName} - {selectedRequest.service}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <span className="font-medium">Montant total:</span>
                <span className="text-lg font-bold">{selectedRequest.quote.amount} €</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">Détails du service:</h3>
                <p className="text-gray-700">{selectedRequest.quote.details}</p>
              </div>
              {selectedRequest.appointment && (
                <div className="space-y-2 mt-4">
                  <h3 className="font-medium">Rendez-vous programmé:</h3>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    <span>
                      {formatDate(selectedRequest.appointment.date)} à {selectedRequest.appointment.time}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setIsQuoteDialogOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Fermer
              </button>
              {!selectedRequest.appointment && (
                <button
                  onClick={handleAcceptQuote}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Accepter le devis
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Rendez-vous */}
      {isAppointmentDialogOpen && selectedRequest && selectedRequest.appointment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Détails du rendez-vous</h2>
              <p className="text-gray-600 mt-1">
                {selectedRequest.artisanName} - {selectedRequest.service}
              </p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">
                    {formatDate(selectedRequest.appointment.date)}
                  </p>
                  <p className="text-blue-600 font-semibold">
                    à {selectedRequest.appointment.time}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">Service:</h3>
                <p className="text-gray-700">{selectedRequest.service}</p>
              </div>
              {selectedRequest.quote && (
                <div className="space-y-2">
                  <h3 className="font-medium">Devis accepté:</h3>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                    <span>Montant total:</span>
                    <span className="font-bold">{selectedRequest.quote.amount} €</span>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
              <p className="font-medium">Note importante:</p>
              <p className="mt-1">
                Pour toute modification de rendez-vous, veuillez contacter directement l'artisan.
              </p>
            </div>
            <div className="px-4 py-2 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setIsAppointmentDialogOpen(false)}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}