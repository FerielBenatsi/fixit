"use client"

import { useState } from "react"
import { FileText, Download } from "lucide-react"

export default function QuotesSection() {
  const [quotes, setQuotes] = useState([
    {
      id: 1,
      artisanName: "Jean Dupont",
      specialty: "Plombier",
      service: "Rénovation salle de bain",
      date: "2025-04-20",
      amount: 2500,
      status: "pending",
      details: "Inclut le remplacement de la baignoire par une douche, l'installation d'un nouveau lavabo et d'un WC suspendu.",
    },
    {
      id: 2,
      artisanName: "Sophie Martin",
      specialty: "Électricienne",
      service: "Installation prises électriques",
      date: "2025-04-18",
      amount: 180,
      status: "accepted",
      details: "Inclut le matériel et la main d'œuvre pour l'installation de 3 prises électriques.",
    },
    {
      id: 3,
      artisanName: "Marie Petit",
      specialty: "Peintre",
      service: "Peinture salon et salle à manger",
      date: "2025-04-12",
      amount: 950,
      status: "accepted",
      details: "Inclut la préparation des murs, la peinture et le matériel pour 40m².",
    },
    {
      id: 4,
      artisanName: "Pierre Leroy",
      specialty: "Menuisier",
      service: "Fabrication étagères sur mesure",
      date: "2025-04-10",
      amount: 750,
      status: "rejected",
      details: "Fabrication et installation d'étagères sur mesure pour le salon.",
    },
  ])

  const [activeTab, setActiveTab] = useState('pending')
  const [selectedQuote, setSelectedQuote] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleViewQuote = (quote) => {
    setSelectedQuote(quote)
    setIsModalOpen(true)
  }

  const handleAcceptQuote = () => {
    setQuotes(quotes.map(q => 
      q.id === selectedQuote.id ? { ...q, status: "accepted" } : q
    ))
    setIsModalOpen(false)
  }

  const handleRejectQuote = () => {
    setQuotes(quotes.map(q => 
      q.id === selectedQuote.id ? { ...q, status: "rejected" } : q
    ))
    setIsModalOpen(false)
  }

  const filteredQuotes = {
    pending: quotes.filter(q => q.status === "pending"),
    accepted: quotes.filter(q => q.status === "accepted"),
    rejected: quotes.filter(q => q.status === "rejected")
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Gestion des devis</h1>

      <div className="flex space-x-2 mb-6 bg-gray-200 w-fit p-1">
        {Object.keys(filteredQuotes).map((status) => (
          <button
            key={status}
            onClick={() => setActiveTab(status)}
            className={`px-4 py-2 flex items-center font-medium ${
              activeTab === status 
               ? 'bg-white' 
               : 'text-gray-500'
            }`}
          >
            {{
              pending: 'En attente',
              accepted: 'Acceptés',
              rejected: 'Refusés'
            }[status]} 
            <span className="ml-2 bg-gray-200 rounded-full px-2 py-1 text-xs">
              {filteredQuotes[status].length}
            </span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm border-gray-200 border">
        <div className="p-6 overflow-x-auto">
          <table className="w-full ">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Artisan', 'Spécialité', 'Service', 'Date', 'Montant', 'Actions'].map(header => (
                  <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredQuotes[activeTab].map(quote => (
                <tr key={quote.id} className="hover:bg-gray-50 border-b border-gray-200" >
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{quote.artisanName}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{quote.specialty}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{quote.service}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(quote.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{quote.amount} €</td>
                  <td className="px-6 py-4 text-left">
                    <div className="flex justify-left ">
                      <button
                        onClick={() => handleViewQuote(quote)}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                      >
                        <FileText className="h-4 w-4 text-blue-500" />
                      </button>
                    
                    </div>
                  </td>
                </tr>
              ))}
              
              {filteredQuotes[activeTab].length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                    {{
                      pending: 'Aucun devis en attente',
                      accepted: 'Aucun devis accepté',
                      rejected: 'Aucun devis refusé'
                    }[activeTab]}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && selectedQuote && (
        <div 
        style={{
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(107, 114, 128, 0.5)',
          }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold">Détails du devis</h3>
              <p className="text-sm text-gray-500 mt-1">
                {selectedQuote.artisanName} - {selectedQuote.service}
              </p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex justify-between">
                <span className="font-medium">Montant total:</span>
                <span className="font-bold">{selectedQuote.amount} €</span>
              </div>
              <div>
                <span className="font-medium">Date du devis:</span>
                <p className="text-sm text-gray-500">
                  {new Date(selectedQuote.date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <span className="font-medium">Détails:</span>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedQuote.details}
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end gap-2">
              {selectedQuote.status === "pending" && (
                <>
                  <button
                    onClick={handleRejectQuote}
                    className="px-4 py-2 border border-gray-100  rounded-md hover:bg-gray-100"
                  >
                    Refuser
                  </button>
                  <button
                    onClick={handleAcceptQuote}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600
                    "
                  >
                    Accepter
                  </button>
                </>
              )}
              {selectedQuote.status !== "pending" && (
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-100 text-white rounded-md hover:bg-gray-100"
                >
                  Fermer
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}