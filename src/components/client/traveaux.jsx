
import { useState } from "react"
import { MessageSquare, Calendar } from "lucide-react"

export default function ProjectsSection() {
  const [projects, setProjects] = useState([
    {
    id: 1,
    artisanName: "Sophie Martin",
    specialty: "Électricienne",
    service: "Installation prises électriques",
    startDate: "2025-05-10",
    endDate: "2025-05-10",
    progress: 0,
    status: "scheduled",
  },
  {
    id: 2,
    artisanName: "Jean Dupont",
    specialty: "Plombier",
    service: "Rénovation salle de bain",
    startDate: "2025-04-15",
    endDate: "2025-05-30",
    progress: 45,
    status: "in_progress",
  },
  {
    id: 3,
    artisanName: "Marie Petit",
    specialty: "Peintre",
    service: "Peinture salon et salle à manger",
    startDate: "2025-05-15",
    endDate: "2025-05-20",
    progress: 0,
    status: "scheduled",
  },
  {
    id: 4,
    artisanName: "Thomas Dubois",
    specialty: "Menuisier",
    service: "Installation étagères",
    startDate: "2025-03-10",
    endDate: "2025-03-12",
    progress: 100,
    status: "completed",
  },
  ])






  const scheduledProjects = projects.filter((proj) => proj.status === "scheduled")
  const inProgressProjects = projects.filter((proj) => proj.status === "in_progress")
  const completedProjects = projects.filter((proj) => proj.status === "completed")

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Mes projets</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Carte Projets à venir */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="pb-2">
            <h3 className="text-lg font-semibold">Projets à venir</h3>
            <p className="text-sm text-gray-500 mt-1">Projets programmés mais pas encore commencés</p>
          </div>
          <div className="text-2xl font-bold text-gray-900">{scheduledProjects.length}</div>
        </div>

        {/* Carte Projets en cours */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="pb-2">
            <h3 className="text-lg font-semibold">Projets en cours</h3>
            <p className="text-sm text-gray-500 mt-1">Projets actuellement en cours de réalisation</p>
          </div>
          <div className="text-2xl font-bold text-gray-900">{inProgressProjects.length}</div>
        </div>

        {/* Carte Projets terminés */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="pb-2">
            <h3 className="text-lg font-semibold">Projets terminés</h3>
            <p className="text-sm text-gray-500 mt-1">Projets complétés avec succès</p>
          </div>
          <div className="text-2xl font-bold text-gray-900">{completedProjects.length}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className=" p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Tous mes projets</h2>
          <p className="text-sm text-gray-500 mt-1">Suivez l'avancement de vos projets avec les artisans</p>
        </div>

        <div className="p-6 overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {['Artisan', 'Spécialité', 'Service', 'Date début', 'Date fin prévue', 'Progression', 'Statut'].map((header) => (
                  <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 ">{project.artisanName}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{project.specialty}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{project.service}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(project.startDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(project.endDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600" 
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : project.status === 'in_progress' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-gray-100 text-gray-800'
                    }`}>
                      {project.status === 'completed'
                        ? 'Terminé'
                        : project.status === 'in_progress'
                          ? 'En cours'
                          : 'Programmé'}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}