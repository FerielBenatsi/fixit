"use client"
import { CheckCircle } from "lucide-react"

export function RegistrationComplete({ role, onComplete }) {
  return (
    <div className="text-center py-8">
      <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
        <CheckCircle className="h-6 w-6 text-green-600" />
      </div>
      <h3 className="text-lg font-medium mb-2">Inscription réussie !</h3>
      <p className="text-gray-600 mb-6">
        {role === "artisan"
          ? "Votre compte artisan a été créé avec succès."
          : "Votre compte client a été créé avec succès."}
      </p>
      <button
        onClick={onComplete}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Commencer
      </button>
    </div>
  )
}