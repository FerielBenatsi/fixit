"use client"
import { useState } from "react"
import { X } from "lucide-react"
import { RoleSelection } from "./Roleselection"
import { BasicInfoForm } from "./BasicInfoForm"
import { ArtisanDetailsForm } from "./ArtisanDetailsForm"
import { ArtisanAvailabilityForm } from "./ArtisanAvailabilityForm"
import { RegistrationComplete } from "./RegistrationComplete"

export function RegistrationModal({ isOpen, onClose }) {
  // États
  const [role, setRole] = useState(null)
  const [currentStep, setCurrentStep] = useState("role")
  
  // Données du formulaire
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    profession: "",
    experience: "",
    description: "",
    location: "",
    weeklyAvailability: {
      lundi: { enabled: false, startTime: "09:00", endTime: "18:00" },
      mardi: { enabled: false, startTime: "09:00", endTime: "18:00" },
      mercredi: { enabled: false, startTime: "09:00", endTime: "18:00" },
      jeudi: { enabled: false, startTime: "09:00", endTime: "18:00" },
      vendredi: { enabled: false, startTime: "09:00", endTime: "18:00" },
      samedi: { enabled: false, startTime: "09:00", endTime: "18:00" },
      dimanche: { enabled: false, startTime: "09:00", endTime: "18:00" }
    },
    vacationDates: [],
    emergencyAvailable: false,
    leadTime: ""
  })

  if (!isOpen) return null

  const updateFormData = (data) => {
    setFormData(prev => ({ ...prev, ...data }))
  }

  // Navigation
  const handleNext = () => {
    if (currentStep === "role") setCurrentStep("basic-info")
    else if (currentStep === "basic-info") {
      role === "artisan" ? setCurrentStep("artisan-details") : setCurrentStep("complete")
    }
    else if (currentStep === "artisan-details") setCurrentStep("artisan-availability")
    else if (currentStep === "artisan-availability") setCurrentStep("complete")
  }

  const handleBack = () => {
    if (currentStep === "basic-info") setCurrentStep("role")
    else if (currentStep === "artisan-details") setCurrentStep("basic-info")
    else if (currentStep === "artisan-availability") setCurrentStep("artisan-details")
  }

  const handleComplete = () => {
    console.log("Inscription terminée", formData)
    onClose()
  }

  // Calcul progression
  const getProgress = () => {
    const steps = role === "artisan" ? 
      ["role", "basic-info", "artisan-details", "artisan-availability", "complete"] :
      ["role", "basic-info", "complete"]
    
    const currentIndex = steps.indexOf(currentStep)
    return (currentIndex / (steps.length - 1)) * 100
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
        <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-1 text-gray-500 hover:bg-gray-100">
          <X className="h-5 w-5" />
        </button>

        {/* En-tête */}
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold">Créer un compte</h2>
          {currentStep !== "role" && currentStep !== "complete" && (
            <p className="text-gray-600">Étape {currentStep === "basic-info" ? 1 : 
                                        currentStep === "artisan-details" ? 2 : 
                                        currentStep === "artisan-availability" ? 3 : 0} sur {role === "artisan" ? 4 : 2}</p>
          )}
        </div>

        {/* Barre de progression */}
        <div className="mb-6 h-2 w-full bg-gray-200 rounded-full">
          <div 
            className="h-full bg-blue-600 rounded-full" 
            style={{ width: `${getProgress()}%` }}
          />
        </div>

        {/* Contenu */}
        <div className="min-h-[400px]">
          {currentStep === "role" && (
            <RoleSelection selectedRole={role} onSelectRole={setRole} onNext={handleNext} />
          )}

          {currentStep === "basic-info" && (
            <BasicInfoForm
              formData={formData}
              updateFormData={updateFormData}
              onBack={handleBack}
              onNext={handleNext}
            />
          )}

          {currentStep === "artisan-details" && (
            <ArtisanDetailsForm
              formData={formData}
              updateFormData={updateFormData}
              onBack={handleBack}
              onNext={handleNext}
            />
          )}

          {currentStep === "artisan-availability" && (
            <ArtisanAvailabilityForm
              formData={formData}
              updateFormData={updateFormData}
              onBack={handleBack}
              onNext={handleNext}
            />
          )}

          {currentStep === "complete" && (
            <RegistrationComplete role={role} onComplete={handleComplete} />
          )}
        </div>
      </div>
    </div>
  )
}