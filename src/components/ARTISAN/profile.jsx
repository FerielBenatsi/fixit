
import { useState } from "react"
import { Star, StarHalf, Edit2, Save, X } from "lucide-react"

export default function ProfileSection() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@example.com",
    phone: "06 12 34 56 78",
    address: "123 Rue de Paris, 75001 Paris",
    specialty: "plomberie",
    description: "Plombier professionnel avec plus de 10 ans d'expérience dans l'installation et la réparation de systèmes de plomberie résidentiels et commerciaux.",
    rating: 4.5,
    experience: 10,
  
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setProfile(prev => ({ ...prev, [name]: value }))
  }

  const handleSpecialtyChange = (value) => {
    setProfile(prev => ({ ...prev, specialty: value }))
  }

  const handleSave = () => {
    setIsEditing(false)
    // Logique de sauvegarde ici
  }

  const renderRatingStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)
    }

    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400" />)
    }

    const remainingStars = 5 - stars.length
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />)
    }

    return stars
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profil Professionnel</h1>
          <p className="text-gray-600 mt-1">Gérez votre profil et vos informations</p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
            <div className="flex mr-1">
              {renderRatingStars(profile.rating)}
            </div>
            <span className="text-sm font-medium text-yellow-800">
              {profile.rating.toFixed(1)}
            </span>
          </div>
          
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${isEditing 
              ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' 
              : 'bg-blue-500 text-white hover:bg-blue-600'}`}
          >
            {isEditing ? (
              <>
                <X className="w-5 h-5" />
                Annuler
              </>
            ) : (
              <>
                <Edit2 className="w-5 h-5" />
                Modifier
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {/* En-tête */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-600">
              {profile.firstName.charAt(0)}{profile.lastName.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {profile.firstName} {profile.lastName}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                  {profile.specialty}
                </span>
                <span className="text-sm text-gray-600">
                  {profile.experience} ans d'expérience
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Prénom</label>
              <input
                type="text"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-3 py-2 rounded-md border ${isEditing 
                  ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                  : 'border-transparent bg-gray-100'}`}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Nom</label>
              <input
                type="text"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-3 py-2 rounded-md border ${isEditing 
                  ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                  : 'border-transparent  bg-gray-100'}`}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-3 py-2 rounded-md border ${isEditing 
                  ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                  : 'border-transparent  bg-gray-100'}`}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Téléphone</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-3 py-2 rounded-md border ${isEditing 
                  ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                  : 'border-transparent  bg-gray-100'}`}
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="block text-sm font-medium text-gray-700">Adresse</label>
              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-3 py-2 rounded-md border ${isEditing 
                  ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                  : 'border-transparent  bg-gray-100'}`}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Spécialité</label>
              <select
                value={profile.specialty}
                onChange={(e) => handleSpecialtyChange(e.target.value)}
                disabled={!isEditing}
                className={`w-full px-3 py-2 rounded-md border ${isEditing 
                  ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                  : 'border-transparent bg-gray-100'}`}
              >
                <option value="plomberie">Plomberie</option>
                <option value="electricite">Électricité</option>
                <option value="menuiserie">Menuiserie</option>
                <option value="maconnerie">Maçonnerie</option>
                <option value="peinture">Peinture</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Expérience (années)</label>
              <input
                type="number"
                name="experience"
                value={profile.experience}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-3 py-2 rounded-md border ${isEditing 
                  ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                  : 'border-transparent bg-gray-50'}`}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={profile.description}
              onChange={handleChange}
              disabled={!isEditing}
              rows={4}
              className={`w-full px-3 py-2 rounded-md border ${isEditing 
                ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' 
                : 'border-transparent bg-gray-50'}`}
            />
          </div>

     
        </div>

        {isEditing && (
          <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-end">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Save className="w-5 h-5" />
              Enregistrer les modifications
            </button>
          </div>
        )}
      </div>
    </div>
  )
}