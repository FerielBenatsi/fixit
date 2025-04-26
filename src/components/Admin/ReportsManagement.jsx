import { useState } from "react";
import { CheckCircle2, XCircle, Info, Search, Filter } from "lucide-react";

const ReportsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tous");
  const [selectedReport, setSelectedReport] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [actionType, setActionType] = useState("");

  // Mock data
  const reports = [
    {
      id: 1,
      clientName: "Émilie Bernard",
      artisanName: "Jean Dupont",
      reason: "Travail non terminé",
      date: "2023-05-15",
      status: "En attente",
      details: "Le client rapporte que l'artisan a quitté le chantier avant d'avoir terminé les travaux convenus dans le contrat.",
    },
    {
      id: 2,
      clientName: "Lucas Petit",
      artisanName: "Marie Laurent",
      reason: "Qualité insuffisante",
      date: "2023-06-02",
      status: "Validé",
      details: "Le client a fourni des photos montrant des défauts de finition et des matériaux de qualité inférieure à ceux convenus.",
    },
    {
      id: 3,
      clientName: "Camille Roux",
      artisanName: "Pierre Martin",
      reason: "Retard important",
      date: "2023-06-10",
      status: "Rejeté",
      details: "Retard de 3 semaines sur le projet, mais l'artisan a fourni des justifications acceptables (problèmes de santé).",
    },
    {
      id: 4,
      clientName: "Antoine Moreau",
      artisanName: "Sophie Dubois",
      reason: "Facturation incorrecte",
      date: "2023-06-18",
      status: "En attente",
      details: "Le client a reçu une facture supérieure de 15% au devis initial sans explication.",
    },
    {
      id: 5,
      clientName: "Julie Girard",
      artisanName: "Thomas Leroy",
      reason: "Non-respect du devis",
      date: "2023-06-25",
      status: "En attente",
      details: "Plusieurs éléments inclus dans le devis n'ont pas été réalisés, notamment la pose de lambris dans la salle de bain.",
    },
  ];

  // Filter reports
  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.artisanName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.reason.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesFilter = true;
    if (filterStatus === "Traités") {
      matchesFilter = report.status === "Validé" || report.status === "Rejeté";
    } else if (filterStatus === "Non traités") {
      matchesFilter = report.status === "En attente";
    }

    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "En attente":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            {status}
          </span>
        );
      case "Validé":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {status}
          </span>
        );
      case "Rejeté":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            {status}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {status}
          </span>
        );
    }
  };

  const handleActionClick = (report, type) => {
    setSelectedReport(report);
    setActionType(type);
    setIsConfirmOpen(true);
  };

  const confirmAction = () => {

    console.log(`${actionType} report ${selectedReport.id}`);
    setIsConfirmOpen(false);
  };

  const openDetails = (report) => {
    setSelectedReport(report);
    setIsDetailOpen(true);
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto bg-gray-50">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des Signalements</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border-b border-gray-200">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-800">Liste des Signalements</h2>
          <p className="text-sm text-gray-500 mt-1">
            Gérez les signalements des clients concernant les artisans.
          </p>
          
          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Rechercher un signalement..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              >
                <option value="Tous">Tous</option>
                <option value="Non traités">Non traités</option>
                <option value="Traités">Traités</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto p-3">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 border-t border-b border-gray-200">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Artisan
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Motif
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReports.length > 0 ? (
                filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{report.clientName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-900">{report.artisanName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-900">{report.reason}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-gray-500">
                        {new Date(report.date).toLocaleDateString("fr-FR")}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(report.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end items-center space-x-2">
                        <button
                          onClick={() => openDetails(report)}
                          className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                        >
                          <Info className="h-5 w-5" />
                        </button>
                        {report.status === "En attente" && (
                          <>
                            <button
                              onClick={() => handleActionClick(report, "validate")}
                              className="text-green-500 hover:text-green-700 p-1 rounded-full hover:bg-green-50"
                            >
                              <CheckCircle2 className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => handleActionClick(report, "reject")}
                              className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50"
                            >
                              <XCircle className="h-5 w-5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-24 text-center text-gray-500">
                    Aucun signalement trouvé
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Details Modal */}
      {selectedReport && (
        <div className={`fixed inset-0 overflow-y-auto ${isDetailOpen ? "block" : "hidden"}`}>
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div
                style={{
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  backgroundColor: 'rgba(107, 114, 128, 0.5)',
                }}
                className="absolute inset-0" 
                onClick={() => setIsDetailOpen(false)}
              ></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      Détails du Signalement #{selectedReport.id}
                    </h3>
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500">Client</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedReport.clientName}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Artisan</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedReport.artisanName}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Motif</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedReport.reason}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Date</p>
                        <p className="mt-1 text-sm text-gray-900">
                          {new Date(selectedReport.date).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Statut</p>
                        <div className="mt-1">
                          {getStatusBadge(selectedReport.status)}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Détails</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedReport.details}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => setIsDetailOpen(false)}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      <div className={`fixed inset-0 overflow-y-auto ${isConfirmOpen ? "block" : "hidden"}`}>
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 transition-opacity" aria-hidden="true">
            <div
              style={{
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                backgroundColor: 'rgba(107, 114, 128, 0.5)',
              }}
              className="absolute inset-0" 
              onClick={() => setIsConfirmOpen(false)}
            ></div>
          </div>
          <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    {actionType === "validate" ? "Valider le signalement" : "Rejeter le signalement"}
                  </h3>
                  <div className="mt-4">
                    <p className="text-sm text-gray-500">
                      Vous êtes sur le point de {actionType === "validate" ? "valider" : "rejeter"} le signalement de{" "}
                      {selectedReport?.clientName} concernant {selectedReport?.artisanName}.
                    </p>
                    <p className="mt-2 text-sm text-gray-500">
                      {actionType === "validate"
                        ? "Cette action marquera le signalement comme 'Validé' et pourra entraîner des mesures à l'encontre de l'artisan."
                        : "Cette action marquera le signalement comme 'Rejeté' et aucune mesure ne sera prise à l'encontre de l'artisan."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                className={`w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 ${
                  actionType === "validate" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                } text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  actionType === "validate" ? "focus:ring-green-500" : "focus:ring-red-500"
                } sm:ml-3 sm:w-auto sm:text-sm`}
                onClick={confirmAction}
              >
                Confirmer
              </button>
              <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={() => setIsConfirmOpen(false)}
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsManagement;