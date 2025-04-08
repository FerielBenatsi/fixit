"use client"
import { useState } from "react"

export function ArtisanAvailabilityForm({ formData, updateFormData, onBack, onNext }) {
  const [dateInput, setDateInput] = useState("")
  const [errors, setErrors] = useState({})

  const weekdays = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]
  const timeOptions = Array.from({ length: 28 }, (_, i) => {
    const hour = 7 + Math.floor(i / 2)
    const minute = i % 2 === 0 ? '00' : '30'
    return `${hour.toString().padStart(2, '0')}:${minute}`
  })

  // Fonction pour formater la date en français
  const formatDate = (date) => {
    if (!date) return ""
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Toggle l'activation d'un jour
  const toggleDay = (day) => {
    const updated = { ...formData.weeklyAvailability }
    updated[day].enabled = !updated[day].enabled
    updateFormData({ weeklyAvailability: updated })
  }

  // Mettre à jour les horaires
  const updateTime = (day, field, value) => {
    const updated = { ...formData.weeklyAvailability }
    updated[day][field] = value
    updateFormData({ weeklyAvailability: updated })
  }

  // Ajouter une date d'indisponibilité
  const addUnavailableDate = () => {
    if (!dateInput) {
      setErrors({...errors, date: "Veuillez sélectionner une date"})
      return
    }

    const newDate = new Date(dateInput)
    if (isNaN(newDate.getTime())) {
      setErrors({...errors, date: "Date invalide"})
      return
    }

    updateFormData({
      vacationDates: [...formData.vacationDates, newDate]
    })
    setDateInput("")
    setErrors({...errors, date: null})
  }

  // Supprimer une date
  const removeDate = (index) => {
    const newDates = [...formData.vacationDates]
    newDates.splice(index, 1)
    updateFormData({ vacationDates: newDates })
  }

  // Valider avant de continuer
  const validate = () => {
    const newErrors = {}
    const hasEnabledDay = Object.values(formData.weeklyAvailability).some(d => d.enabled)
    
    if (!hasEnabledDay) {
      newErrors.availability = "Sélectionnez au moins un jour de disponibilité"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onNext()
  }

  return (
    <div className="flex flex-col h-full">
      {/* Zone scrollable */}
      <div className="overflow-y-auto max-h-[60vh] pr-2 mb-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Horaires hebdomadaires */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Disponibilités hebdomadaires</h3>
            
            {weekdays.map(day => (
              <div key={day} className="flex items-start gap-4">
                <label className="flex items-center gap-2 w-32">
                  <input
                    type="checkbox"
                    checked={formData.weeklyAvailability[day].enabled}
                    onChange={() => toggleDay(day)}
                    className="h-4 w-4"
                  />
                  <span className="capitalize">{day}</span>
                </label>

                {formData.weeklyAvailability[day].enabled && (
                  <div className="flex items-center gap-2 flex-1">
                    <select
                      value={formData.weeklyAvailability[day].startTime}
                      onChange={(e) => updateTime(day, 'startTime', e.target.value)}
                      className="border p-2 rounded w-24"
                    >
                      {timeOptions.map(time => (
                        <option key={`${day}-start-${time}`} value={time}>{time}</option>
                      ))}
                    </select>
                    <span>à</span>
                    <select
                      value={formData.weeklyAvailability[day].endTime}
                      onChange={(e) => updateTime(day, 'endTime', e.target.value)}
                      className="border p-2 rounded w-24"
                    >
                      {timeOptions.map(time => (
                        <option key={`${day}-end-${time}`} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            ))}
            {errors.availability && <p className="text-red-500 text-sm">{errors.availability}</p>}
          </div>

          {/* Dates d'indisponibilité */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Jours d'indisponibilité</h3>
            
            <div className="flex gap-4">
              <input
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="border p-2 rounded flex-1"
              />
              <button
                type="button"
                onClick={addUnavailableDate}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
              >
                Ajouter
              </button>
            </div>
            {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}

            {/* Liste des dates */}
            {formData.vacationDates.length > 0 && (
              <div className="mt-4 space-y-2">
                {formData.vacationDates.map((date, index) => (
                  <div key={index} className="flex items-center w-[200px] justify-between text-red-500 bg-red-100 pl-2 pr-2 border border-red-500 rounded-[50px]">
                    <span>{formatDate(date)}</span>
                    <button
                      type="button"
                      onClick={() => removeDate(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>
      </div>

      {/* Boutons fixes */}
      <div className="flex justify-between pt-4 border-t mt-auto">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 border rounded hover:bg-gray-100"
        >
          Retour
        </button>
        <button
          type="submit"
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Continuer
        </button>
      </div>
    </div>
  )
}