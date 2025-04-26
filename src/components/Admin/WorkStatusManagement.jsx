"use client"

import { useState } from "react"
import { Info, Search } from "lucide-react"

const WorkStatusManagement = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedWork, setSelectedWork] = useState(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // Mock data
  const workStatus = [
    {
      id: 1,
      projectName: "Rénovation salle de bain",
      clientName: "Émilie Bernard",
      artisanName: "Jean Dupont",
      startDate: "2023-05-10",
      endDate: "2023-06-15",
      progress: 75,
      status: "En cours",
      details: "Rénovation complète avec remplacement des carrelages et sanitaires."
    },
    {
      id: 2,
      projectName: "Installation électrique",
      clientName: "Lucas Petit",
      artisanName: "Marie Laurent",
      startDate: "2023-06-01",
      endDate: "2023-06-10",
      progress: 100,
      status: "Terminé",
      details: "Mise aux normes de l'installation électrique complète."
    },
    {
      id: 3,
      projectName: "Fabrication meuble sur mesure",
      clientName: "Camille Roux",
      artisanName: "Pierre Martin",
      startDate: "2023-06-05",
      endDate: "2023-07-05",
      progress: 40,
      status: "En cours",
      details: "Meuble bibliothèque en chêne massif sur mesure."
    },
    {
      id: 4,
      projectName: "Peinture intérieure",
      clientName: "Antoine Moreau",
      artisanName: "Sophie Dubois",
      startDate: "2023-06-15",
      endDate: "2023-06-30",
      progress: 20,
      status: "En cours",
      details: "Peinture des murs et plafonds sur 120m²."
    },
    {
      id: 5,
      projectName: "Construction terrasse",
      clientName: "Julie Girard",
      artisanName: "Thomas Leroy",
      startDate: "2023-05-20",
      endDate: "2023-06-20",
      progress: 90,
      status: "En cours",
      details: "Terrasse en bois exotique de 25m²."
    },
  ]

  const filteredWorkStatus = workStatus.filter(
    (work) =>
      work.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      work.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      work.artisanName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status) => {
    switch (status) {
      case "En cours":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {status}
          </span>
        )
      case "Terminé":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {status}
          </span>
        )
      case "En attente":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            {status}
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {status}
          </span>
        )
    }
  }

  const ProgressBar = ({ value }) => {
    return (
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    )
  }

  const openDetails = (work) => {
    setSelectedWork(work)
    setIsDialogOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">État des Travaux</h1>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Suivi des Travaux</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Suivez l'état d'avancement des travaux des artisans pour les clients
                </p>
              </div>
             
             
            </div>
            
            <div className="mt-4">
            <input
              type="text"
              placeholder="Rechercher un travail..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          </div>

          <div className="overflow-x-auto p-3">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 border-t border-b border-gray-200">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Projet
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Artisan
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progression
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
                {filteredWorkStatus.length > 0 ? (
                  filteredWorkStatus.map((work) => (
                    <tr key={work.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {work.projectName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {work.clientName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {work.artisanName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-24">
                            <ProgressBar value={work.progress} />
                          </div>
                          <span className="text-sm text-gray-700">{work.progress}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(work.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => openDetails(work)}
                          className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                        >
                          <Info className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                      Aucun projet trouvé
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Project Details Dialog */}
      {isDialogOpen && selectedWork && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div 
                className="absolute inset-0 bg-gray-500 opacity-75"
                onClick={() => setIsDialogOpen(false)}
              ></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      Détails du Projet #{selectedWork.id}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Informations complètes sur le projet "{selectedWork.projectName}"
                    </p>
                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500">Projet</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedWork.projectName}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Client</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedWork.clientName}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Artisan</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedWork.artisanName}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Date de début</p>
                        <p className="mt-1 text-sm text-gray-900">
                          {new Date(selectedWork.startDate).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Date de fin prévue</p>
                        <p className="mt-1 text-sm text-gray-900">
                          {new Date(selectedWork.endDate).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Progression</p>
                        <div className="mt-1 flex items-center gap-3">
                          <div className="w-full">
                            <ProgressBar value={selectedWork.progress} />
                          </div>
                          <span className="text-sm text-gray-700">{selectedWork.progress}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Statut</p>
                        <div className="mt-1">
                          {getStatusBadge(selectedWork.status)}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Description</p>
                        <p className="mt-1 text-sm text-gray-900">{selectedWork.details}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkStatusManagement