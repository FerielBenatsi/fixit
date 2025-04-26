import { useState } from "react";
import { Check, X, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function RequestsSection() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      clientName: "Marie Martin",
      service: "Installation salle de bain",
      description: "Rénovation complète d'une salle de bain, incluant douche, lavabo et WC.",
      date: "2023-05-15",
      status: "pending",
      needsQuote: true,
      quote: null,
      appointment: null,
    },
    {
      id: 2,
      clientName: "Pierre Durand",
      service: "Réparation fuite",
      description: "Fuite sous l'évier de la cuisine à réparer rapidement.",
      date: "2023-05-14",
      status: "pending",
      needsQuote: false,
      quote: null,
      appointment: null,
    },
    {
      id: 3,
      clientName: "Sophie Petit",
      service: "Installation chauffe-eau",
      description: "Remplacement d'un chauffe-eau électrique ancien.",
      date: "2023-05-10",
      status: "accepted",
      needsQuote: true,
      quote: {
        amount: 850,
        details: "Inclut le matériel et la main d'œuvre pour l'installation d'un chauffe-eau de 150L.",
      },
      appointment: {
        date: "2025-05-25",
        time: "10:00",
      },
    },
    {
      id: 4,
      clientName: "Lucas Bernard",
      service: "Débouchage canalisation",
      description: "Canalisation bouchée dans la salle de bain.",
      date: "2023-05-08",
      status: "rejected",
      needsQuote: false,
      quote: null,
      appointment: null,
    },
  ]);

  const [currentRequest, setCurrentRequest] = useState(null);
  const [isQuoteDialogOpen, setIsQuoteDialogOpen] = useState(false);
  const [isAppointmentDialogOpen, setIsAppointmentDialogOpen] = useState(false);
  const [quoteDetails, setQuoteDetails] = useState({
    amount: "",
    details: "",
  });
  const [appointmentDetails, setAppointmentDetails] = useState({
    date: new Date(),
    time: "10:00",
  });
  const [activeTab, setActiveTab] = useState("pending");

  // Générer des créneaux horaires
  const timeSlots = [];
  for (let hour = 8; hour <= 18; hour++) {
    for (const minute of [0, 30]) {
      timeSlots.push(`${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`);
    }
  }

  const handleAccept = (request) => {
    setCurrentRequest(request);
    if (request.needsQuote && !request.quote) {
      setQuoteDetails({ amount: "", details: "" });
      setIsQuoteDialogOpen(true);
    } else {
      setIsAppointmentDialogOpen(true);
    }
  };

  const handleReject = (requestId) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: "rejected" } : req
    ));
  };

  const handleQuoteSubmit = () => {
    setIsQuoteDialogOpen(false);
    setIsAppointmentDialogOpen(true);
  };

  const handleAppointmentSubmit = () => {
    const updatedRequests = requests.map(req => {
      if (req.id === currentRequest.id) {
        const quote = currentRequest.needsQuote 
          ? { 
              amount: Number(quoteDetails.amount),
              details: quoteDetails.details 
            } 
          : null;
        
        return {
          ...req,
          status: "accepted",
          quote,
          appointment: {
            date: format(appointmentDetails.date, "yyyy-MM-dd"),
            time: appointmentDetails.time
          }
        };
      }
      return req;
    });

    setRequests(updatedRequests);
    setIsAppointmentDialogOpen(false);
  };

  const pendingRequests = requests.filter(req => req.status === "pending");
  const acceptedRequests = requests.filter(req => req.status === "accepted");
  const rejectedRequests = requests.filter(req => req.status === "rejected");

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Demandes de recrutement</h1>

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
      <div className="bg-white rounded-lg  border border-gray-200">
        {/* En attente */}
        {activeTab === "pending" && (
          <div className="pt-6">
            <h2 className="pl-6 text-xl font-semibold mb-4">Demandes en attente</h2>
            {pendingRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Devis</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pendingRequests.map(request => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">{request.clientName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.service}</td>
                        <td className="px-6 py-4 max-w-xs truncate">{request.description}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{new Date(request.date).toLocaleDateString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.needsQuote ? "Oui" : "Non"}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleAccept(request)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-full"
                              title="Accepter"
                            >
                              <Check className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleReject(request.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-full"
                              title="Refuser"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Devis</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rendez-vous</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {acceptedRequests.map(request => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">{request.clientName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.service}</td>
                        <td className="px-6 py-4 max-w-xs truncate">{request.description}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {request.quote ? `${request.quote.amount} €` : "N/A"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {request.appointment 
                            ? `${format(new Date(request.appointment.date), "dd/MM/yyyy", { locale: fr })} à ${request.appointment.time}`
                            : "Non programmé"}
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {rejectedRequests.map(request => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">{request.clientName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{request.service}</td>
                        <td className="px-6 py-4 max-w-xs truncate">{request.description}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {format(new Date(request.date), "dd/MM/yyyy", { locale: fr })}
                        </td>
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
      {isQuoteDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Créer un devis</h2>
              <p className="text-gray-600 mt-1">
                {currentRequest && `Pour ${currentRequest.clientName} - ${currentRequest.service}`}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Montant (€)</label>
                <input
                  type="number"
                  value={quoteDetails.amount}
                  onChange={(e) => setQuoteDetails({...quoteDetails, amount: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Détails</label>
                <textarea
                  value={quoteDetails.details}
                  onChange={(e) => setQuoteDetails({...quoteDetails, details: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setIsQuoteDialogOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={handleQuoteSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Continuer
              </button>
            </div>
          </div>
        </div>
      )}

      {isAppointmentDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Programmer un rendez-vous</h2>
              <p className="text-gray-600 mt-1">
                {currentRequest && `Avec ${currentRequest.clientName} pour ${currentRequest.service}`}
              </p>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <div className="flex items-center gap-2 border border-gray-300 rounded-md p-2">
                  <CalendarIcon className="w-5 h-5 text-gray-400" />
                  <span>
                    {appointmentDetails.date 
                      ? format(appointmentDetails.date, "EEEE d MMMM yyyy", { locale: fr })
                      : "Sélectionnez une date"}
                  </span>
                </div>
                <div className="mt-2 border border-gray-200 rounded-md p-2">
                  <input
                    type="date"
                    value={format(appointmentDetails.date, "yyyy-MM-dd")}
                    onChange={(e) => setAppointmentDetails({
                      ...appointmentDetails,
                      date: new Date(e.target.value)
                    })}
                    min={format(new Date(), "yyyy-MM-dd")}
                    className="w-full"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Heure</label>
                <select
                  value={appointmentDetails.time}
                  onChange={(e) => setAppointmentDetails({
                    ...appointmentDetails,
                    time: e.target.value
                  })}
                  className="w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setIsAppointmentDialogOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={handleAppointmentSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}