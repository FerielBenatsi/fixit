"use client"

import { Hammer, User } from "lucide-react"

export function RoleSelection({ selectedRole, onSelectRole, onNext }) {
  return (
    <div className="space-y-6 p-4 ">
      <h3 className="text-center text-gray-600">Veuillez choisir votre profil pour continuer</h3>
      
      <div className="grid gap-4 md:grid-cols-2">
        
        <div 
          className={`p-4 border  rounded-lg cursor-pointer transition-all ${
            selectedRole === "artisan" ? "border-blue-500 bg-blue-50" : "border-gray-200"
          }`}
          onClick={() => onSelectRole("artisan")}
        >
          <div className="flex flex-col items-start gap-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-full ">
              <Hammer className="text-blue-600 h-6 w-6 " />
            </div>
            <h1 className="font-bold">Artisan</h1>
            <p className="text-sm text-gray-500">Proposez vos services et trouvez des clients</p>
          </div>
          <ul className="text-sm text-gray-600 list-disc pl-5">
            <li>Créez votre profil professionnel</li>
            <li>Recevez des demandes recrutement</li>
            <li>Présentez vos réalisations</li>
            <li>Développer votre activité </li>
          </ul>
        </div>

        {/* Carte Client */}
        <div 
          className={`p-4 border rounded-lg cursor-pointer transition-all ${
            selectedRole === "client" ? "border-blue-500 bg-blue-50" : "border-gray-200"
          }`}
          onClick={() => onSelectRole("client")}
        >
          <div className="flex flex-col items-start gap-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-full">
              <User className="text-blue-600" />
            </div>
            <h1 className="font-bold text-black">Client</h1>
            <p className="text-sm text-gray-500">Trouvez des artisans qualifiés pour vos projets</p>

          </div>
          <ul className="text-sm text-gray-600 list-disc pl-5">
            <li>Rechercher des artisans par métiers</li>
            <li>Consulter les portfolios et avis</li>
            <li>Demandez des devis personnalisés</li>
            <li>Suivez l'avancement de vos projets</li>
          </ul>
        </div>
      </div>
<div className="flex justify-center">
     <button
        onClick={onNext}
        disabled={!selectedRole}
        className={`w-70  py-2 px-4 rounded-md text-white ${
          !selectedRole ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        Continuer
      </button>
</div>
     
    </div>
  )
}