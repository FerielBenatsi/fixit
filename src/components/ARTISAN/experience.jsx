
import { useState } from "react"
import { Plus, Pencil, Trash2, Image as ImageIcon } from "lucide-react"
import exp1 from '../../assets/6be25347-1138-449d-b8f6-8ee968c510f7.jpg';
import exp2 from '../../assets/d0044230-7048-444b-9ce7-a608bd0c8d60.jpg';
import exp3 from '../../assets/Agence de Nantes-Nord à La Chapelle sur Erdre - Optimisez le coût et le délai de vos travaux.jpg';
export default function PortfolioSection() {
  const [experiences, setExperiences] = useState([
    {
      id: 1,
      title: "Rénovation salle de bain complète",
      description: "Installation d'une douche à l'italienne, d'un lavabo double vasque et d'un WC suspendu.",
      photos: [exp3],
      date: "2023-05-15"
    },
    {
      id: 2,
      title: "Installation chauffe-eau",
      description: "Remplacement d'un chauffe-eau électrique par un modèle plus économique.",
      photos: [exp1,exp2,exp3],
      date: "2023-04-10"
    },
    {
        id: 3,
        title: "Installation chauffe-eau",
        description: "Remplacement d'un chauffe-eau électrique par un modèle plus économique.",
        photos: [exp1,exp2],
        date: "2023-04-10"
      },
      {
        id: 4,
        title: "Installation chauffe-eau",
        description: "Remplacement d'un chauffe-eau électrique par un modèle plus économique.",
        photos: [exp1,exp2],
        date: "2023-04-10"
      }
  ])

  const [currentExperience, setCurrentExperience] = useState({
    id: null,
    title: "",
    description: "",
    photos: [],
    date: ""
  })

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  const handleAddExperience = () => {
    setCurrentExperience({
      id: null,
      title: "",
      description: "",
      photos: [],
      date: ""
    })
    setIsEditing(false)
    setIsDialogOpen(true)
  }

  const handleEditExperience = (experience) => {
    setCurrentExperience({ ...experience })
    setIsEditing(true)
    setIsDialogOpen(true)
  }

  const handleDeleteExperience = (id) => {
    setExperiences(experiences.filter(exp => exp.id !== id))
  }

  const handleSaveExperience = () => {
    if (isEditing) {
      setExperiences(experiences.map(exp => 
        exp.id === currentExperience.id ? currentExperience : exp
      ))
    } else {
      const newId = Math.max(0, ...experiences.map(exp => exp.id)) + 1
      setExperiences([...experiences, { ...currentExperience, id: newId }])
    }
    setIsDialogOpen(false)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setCurrentExperience(prev => ({ ...prev, [name]: value }))
  }

  const handleAddPhoto = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newPhotos = [...currentExperience.photos]
      const files = Array.from(e.target.files).slice(0, 3 - newPhotos.length)
      
      files.forEach(file => {
        const reader = new FileReader()
        reader.onload = (event) => {
          newPhotos.push(event.target.result)
          if (newPhotos.length <= 3) {
            setCurrentExperience(prev => ({
              ...prev,
              photos: [...newPhotos]
            }))
          }
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const handleRemovePhoto = (index) => {
    setCurrentExperience(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }))
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Portfolio Professionnel</h1>
          <p className="text-gray-600 mt-2">Montrez vos meilleures réalisations à vos clients</p>
        </div>
        <button
          onClick={handleAddExperience}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Ajouter un projet
        </button>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experiences.map(experience => (
          <div key={experience.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative">
            
              <div className="grid grid-cols-3 gap-1 aspect-video">
                {experience.photos.slice(0, 3).map((photo, index) => (
                  <div key={index} className="relative  overflow-hidden">
                    <img
                      src={photo}
                      alt={`Preview ${index + 1}`}
                      className="absolute inset-0 w-full  h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="absolute top-2 right-2 flex gap-1">
                <button
                  onClick={() => handleEditExperience(experience)}
                  className="p-2 bg-white/90 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <Pencil className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  onClick={() => handleDeleteExperience(experience.id)}
                  className="p-2 bg-white/90 rounded-full hover:bg-red-100 transition-colors"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-lg text-gray-900">{experience.title}</h3>
                {experience.date && (
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {new Date(experience.date).toLocaleDateString('fr-FR')}
                  </span>
                )}
              </div>
              <p className="text-gray-600 mt-2 text-sm line-clamp-2">{experience.description}</p>
              <div className="mt-3 flex items-center text-xs text-gray-500">
                <ImageIcon className="w-4 h-4 mr-1" />
                <span>{experience.photos.length} photo{experience.photos.length > 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal d'édition/ajout */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                {isEditing ? "Modifier le projet" : "Ajouter un nouveau projet"}
              </h2>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Titre du projet</label>
                <input
                  type="text"
                  name="title"
                  value={currentExperience.title}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ex: Rénovation salle de bain"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Date de réalisation</label>
                <input
                  type="date"
                  name="date"
                  value={currentExperience.date}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  name="description"
                  value={currentExperience.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Décrivez en détail le projet réalisé..."
                ></textarea>
                <p className="text-xs text-gray-500">
                  {currentExperience.description.split(/\s+/).filter(Boolean).length}/100 mots
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Photos ({currentExperience.photos.length}/3)
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {currentExperience.photos.map((photo, index) => (
                    <div key={index} className="relative aspect-square rounded-md overflow-hidden border border-gray-200">
                      <img
                        src={photo}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => handleRemovePhoto(index)}
                        className="absolute top-1 right-1 p-1 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                      >
                        <Trash2 className="w-3 h-3 text-white" />
                      </button>
                    </div>
                  ))}

                  {currentExperience.photos.length < 3 && (
                    <label className="aspect-square flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-md hover:border-gray-400 cursor-pointer transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleAddPhoto}
                        className="hidden"
                      />
                      <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-500">Ajouter des photos</span>
                    </label>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setIsDialogOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveExperience}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}