import { useState } from "react";
import { RefreshCw } from "lucide-react";

export default function ProjectsSection() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      clientName: "Sophie Petit",
      service: "Installation chauffe-eau",
      startDate: "2025-05-12",
      endDate: "2025-05-20",
      progress: 25,
      status: "in-progress"
    },
    {
      id: 2,
      clientName: "Thomas Dubois",
      service: "Rénovation salle de bain",
      startDate: "2025-04-20",
      endDate: "2025-06-15",
      progress: 60,
      status: "in-progress"
    },
    {
      id: 3,
      clientName: "Émilie Leroy",
      service: "Réparation tuyauterie",
      startDate: "2023-05-10",
      endDate: "2023-05-15",
      progress: 80,
      status: "in-progress"
    },
  ]);

  const [currentProject, setCurrentProject] = useState(null);
  const [isProgressDialogOpen, setIsProgressDialogOpen] = useState(false);
  const [progressValue, setProgressValue] = useState(0);

  const handleUpdateProgress = (project) => {
    setCurrentProject(project);
    setProgressValue(project.progress);
    setIsProgressDialogOpen(true);
  };

  const handleProgressSubmit = () => {
    const updatedProjects = projects.map(proj => 
      proj.id === currentProject.id 
        ? { 
            ...proj, 
            progress: progressValue,
            status: progressValue === 100 ? "completed" : "in-progress"
          } 
        : proj
    );
    setProjects(updatedProjects);
    setIsProgressDialogOpen(false);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  const calculateDaysLeft = (endDate) => {
    const end = new Date(endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} jours` : "Terminé";
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Projets en cours</h1>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Travaux en cours</h2>
          <p className="text-gray-600 mt-1">Suivez l'avancement de vos projets</p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progression</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                    {project.clientName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {project.service}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">
                      <div>Début: {formatDate(project.startDate)}</div>
                      <div>Fin: {formatDate(project.endDate)}</div>
                      <div className="text-xs mt-1">
                        ({calculateDaysLeft(project.endDate)})
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className={`h-2.5 rounded-full ${project.progress < 50 ? 'bg-red-500' : project.progress < 80 ? 'bg-yellow-500' : 'bg-green-500'}`}
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {project.progress}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status === "completed" ? "Terminé" : "En cours"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button
                      onClick={() => handleUpdateProgress(project)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                      title="Mettre à jour la progression"
                    >
                      <RefreshCw className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    Aucun projet en cours
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de mise à jour de la progression */}
      {isProgressDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">Mettre à jour la progression</h2>
              <p className="text-gray-600 mt-1">
                {currentProject && `${currentProject.service} pour ${currentProject.clientName}`}
              </p>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Progression actuelle: <span className="font-bold">{progressValue}%</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={progressValue}
                  onChange={(e) => setProgressValue(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setIsProgressDialogOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={handleProgressSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}