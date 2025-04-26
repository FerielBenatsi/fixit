
import { useState } from "react"
import { Star, Edit, Trash } from "lucide-react"

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      artisanName: "Thomas Dubois",
      specialty: "Menuisier",
      service: "Installation étagères",
      date: "2025-03-15",
      rating: 5,
      comment: "Excellent travail, très professionnel et propre. Je recommande vivement !",
    },
    {
      id: 2,
      artisanName: "Jean Dupont",
      specialty: "Plombier",
      service: "Réparation fuite cuisine",
      date: "2025-02-20",
      rating: 4,
      comment: "Intervention rapide et efficace. Bon rapport qualité-prix.",
    },
  ])

  const [pendingReviews, setPendingReviews] = useState([
    {
      id: 1,
      artisanName: "Sophie Martin",
      specialty: "Électricienne",
      service: "Installation prises électriques",
      completionDate: "2025-04-25",
    },
    {
      id: 2,
      artisanName: "Marie Petit",
      specialty: "Peintre",
      service: "Peinture salon et salle à manger",
      completionDate: "2025-05-20",
    },
  ])

  const [selectedReview, setSelectedReview] = useState(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedPendingReview, setSelectedPendingReview] = useState(null)
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" })
  const [activeTab, setActiveTab] = useState('my_reviews')

  const handleEditReview = (review) => {
    setSelectedReview(review)
    setNewReview({ rating: review.rating, comment: review.comment })
    setIsEditDialogOpen(true)
  }

  const handleDeleteReview = (reviewId) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet avis ?")) {
      setReviews(reviews.filter((r) => r.id !== reviewId))
    }
  }

  const handleAddReview = (pendingReview) => {
    setSelectedPendingReview(pendingReview)
    setNewReview({ rating: 5, comment: "" })
    setIsAddDialogOpen(true)
  }

  const handleSaveReview = () => {
    if (selectedReview) {
      setReviews(reviews.map(r => 
        r.id === selectedReview.id ? { ...r, ...newReview } : r
      ))
      setIsEditDialogOpen(false)
    } else if (selectedPendingReview) {
      const newId = Math.max(0, ...reviews.map(r => r.id)) + 1
      setReviews([...reviews, {
        id: newId,
        artisanName: selectedPendingReview.artisanName,
        specialty: selectedPendingReview.specialty,
        service: selectedPendingReview.service,
        date: new Date().toISOString().split("T")[0],
        ...newReview
      }])
      setPendingReviews(pendingReviews.filter(pr => pr.id !== selectedPendingReview.id))
      setIsAddDialogOpen(false)
    }
  }

  const renderStars = (rating, interactive = false) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${
              i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            } ${interactive ? "cursor-pointer hover:scale-110 transition-transform" : ""}`}
            onClick={interactive ? () => setNewReview({ ...newReview, rating: i + 1 }) : undefined}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Mes avis</h1>

      <div className="flex bg-gray-200 p-1 mb-6 w-fit">
        <button
          onClick={() => setActiveTab('my_reviews')}
          className={`py-2 px-4 font-medium  ${
            activeTab === 'my_reviews' 
              ? 'bg-white' 
              : 'text-gray-500'
          }`}
        >
          Mes avis
          <span className="ml-2 bg-gray-200 rounded-full px-2 py-1 text-xs">
            {reviews.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('pending_reviews')}
          className={`py-2 px-4 font-medium  ${
            activeTab === 'pending_reviews' 
             ? 'bg-white' 
              : 'text-gray-500'
          }`}
        >
          Avis à donner
          <span className="ml-2 bg-gray-200  rounded-full px-2 py-1 text-xs">
            {pendingReviews.length}
          </span>
        </button>
      </div>

      {activeTab === 'my_reviews' ? (
        <div className="bg-white rounded-lg border-gray-200 border">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Mes avis</h2>
            <p className="text-sm text-gray-500 mt-1">Avis que vous avez laissés aux artisans</p>
          </div>
          
          <div className="p-6 overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-gray-200 border-b">
                <tr>
                  {['Artisan', 'Spécialité', 'Service', 'Date', 'Note', 'Commentaire', 'Actions'].map((header) => (
                    <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reviews.map((review) => (
                  <tr key={review.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{review.artisanName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{review.specialty}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{review.service}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(review.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">{renderStars(review.rating)}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{review.comment}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEditReview(review)}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <Edit className="h-4 w-4 text-blue-500" />
                        </button>
                        <button
                          onClick={() => handleDeleteReview(review.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <Trash className="h-4 w-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg  border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Avis à donner</h2>
            <p className="text-sm text-gray-500 mt-1">Services terminés pour lesquels vous pouvez laisser un avis</p>
          </div>
          
          <div className="p-6 overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Artisan', 'Spécialité', 'Service', 'Date de fin', 'Actions'].map((header) => (
                    <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pendingReviews.map((pendingReview) => (
                  <tr key={pendingReview.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{pendingReview.artisanName}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{pendingReview.specialty}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{pendingReview.service}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(pendingReview.completionDate).toLocaleDateString()}
                    </td>
                    <td className="  px-6 py-4 text-left">
                      <button
                        onClick={() => handleAddReview(pendingReview)}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                      >
                        Laisser un avis
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(isEditDialogOpen || isAddDialogOpen) && (
        <div
        style={{
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(107, 114, 128, 0.5)',
          }}
        
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold">
                {isEditDialogOpen ? "Modifier votre avis" : "Laisser un avis"}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {selectedReview?.service || selectedPendingReview?.service} - 
                {selectedReview?.artisanName || selectedPendingReview?.artisanName}
              </p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <span className="font-medium">Note:</span>
                {renderStars(newReview.rating, true)}
              </div>
              <div className="space-y-2">
                <span className="font-medium">Commentaire:</span>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  rows="4"
                  className="w-full p-3 border border-gray-200 rounded-md "
                  placeholder="Partagez votre expérience avec cet artisan..."
                />
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end gap-2">
              <button
                onClick={() => {
                  setIsEditDialogOpen(false)
                  setIsAddDialogOpen(false)
                }}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
              >
                Annuler
              </button>
              <button
                onClick={handleSaveReview}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                {isEditDialogOpen ? "Enregistrer" : "Publier"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}