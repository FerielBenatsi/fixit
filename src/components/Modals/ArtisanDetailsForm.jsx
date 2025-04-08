"use client"
import { useState } from "react"

export function ArtisanDetailsForm({ formData, updateFormData, onBack, onNext }) {
  const [errors, setErrors] = useState({})
  const professions = ["Menuisier", "Plombier", "Électricien", "Peintre", "Maçon"]
  const experiences = ["Débutant", "1-3 ans", "3-5 ans", "5+ ans"]

  const validate = () => {
    const newErrors = {}
    if (!formData.profession) newErrors.profession = "Sélectionnez un métier"
    if (!formData.experience) newErrors.experience = "Sélectionnez votre expérience"
    if (!formData.description || formData.description.length < 30) 
      newErrors.description = "Description trop courte (30 caractères min)"
    if (!formData.location) newErrors.location = "Localisation requise"
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onNext()
  }

  return (
    <div className="flex flex-col h-full">
        <div className="overflow-y-auto max-h-[60vh] pr-2 mb-4">
        <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Métier principal *</label>
        <select
          value={formData.profession}
          onChange={(e) => updateFormData({ profession: e.target.value })}
          className={`w-full p-2 border rounded ${errors.profession ? "border-red-500" : ""}`}
        >
          <option value="">Sélectionnez...</option>
          {professions.map(prof => (
            <option key={prof} value={prof}>{prof}</option>
          ))}
        </select>
        {errors.profession && <p className="text-red-500 text-sm">{errors.profession}</p>}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Années d'expérience *</label>
        <select
          value={formData.experience}
          onChange={(e) => updateFormData({ experience: e.target.value })}
          className={`w-full p-2 border rounded ${errors.experience ? "border-red-500" : ""}`}
        >
          <option value="">Sélectionnez...</option>
          {experiences.map(exp => (
            <option key={exp} value={exp}>{exp}</option>
          ))}
        </select>
        {errors.experience && <p className="text-red-500 text-sm">{errors.experience}</p>}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Description *</label>
        <textarea
          value={formData.description}
          onChange={(e) => updateFormData({ description: e.target.value })}
          className={`w-full p-2 border rounded ${errors.description ? "border-red-500" : ""}`}
          rows={4}
          placeholder="Décrivez vos compétences et spécialités..."
        />
        {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
        <p className="text-xs text-gray-500">{formData.description.length}/30 caractères</p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Zone d'intervention *</label>
        <input
          type="text"
          value={formData.location}
          onChange={(e) => updateFormData({ location: e.target.value })}
          className={`w-full p-2 border rounded ${errors.location ? "border-red-500" : ""}`}
          placeholder="Ex: Paris, Île-de-France"
        />
        {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}
      </div>

   
    </form>
        </div>
        <div className="flex justify-between pt-4 border-t mt-auto"> {/* ← Modification ici */}
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Retour
        </button>
        <button
          type="submit"
          onClick={handleSubmit}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Continuer
        </button>
    </div>
    </div>
   
  )
}