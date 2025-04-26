

import { useState } from "react"
import { Star, StarHalf } from "lucide-react"

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      clientName: "Marie Martin",
      date: "2023-04-15",
      rating: 5,
      comment: "Excellent travail, très professionnel et propre. Je recommande vivement !",
      avatar: "MM",
    },
    {
      id: 2,
      clientName: "Thomas Dubois",
      date: "2023-04-10",
      rating: 4,
      comment: "Intervention rapide et efficace. Bon rapport qualité-prix.",
      avatar: "TD",
    },
    {
      id: 3,
      clientName: "Sophie Petit",
      date: "2023-03-28",
      rating: 5,
      comment: "Très satisfaite du service. Installation rapide et propre.",
      avatar: "SP",
    },
    {
      id: 4,
      clientName: "Lucas Bernard",
      date: "2023-03-15",
      rating: 3,
      comment: "Service correct mais un peu cher à mon goût.",
      avatar: "LB",
    },
    {
      id: 5,
      clientName: "Camille Leroy",
      date: "2023-05-02",
      rating: 5,
      comment: "Service impeccable, technicien très sympathique et compétent. Je ferai à nouveau appel à eux sans hésiter.",
      avatar: "CL",
    },
  ])

  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
  const roundedAverage = Math.round(averageRating * 10) / 10

  const ratingCounts = reviews.reduce((acc, review) => {
    acc[review.rating] = (acc[review.rating] || 0) + 1
    return acc
  }, {})

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star 
          key={`full-${i}`} 
          className="h-5 w-5 fill-yellow-400 text-yellow-400" 
          strokeWidth={1.5}
        />
      )
    }

    if (hasHalfStar) {
      stars.push(
        <StarHalf 
          key="half" 
          className="h-5 w-5 fill-yellow-400 text-yellow-400" 
          strokeWidth={1.5}
        />
      )
    }

    const remainingStars = 5 - stars.length
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star 
          key={`empty-${i}`} 
          className="h-5 w-5 text-gray-300" 
          strokeWidth={1.5}
          fill="transparent"
        />
      )
    }

    return stars
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Avis Clients</h1>
        <p className="text-gray-600 mt-2">Découvrez ce que nos clients pensent de nos services</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Rating Summary Card */}
        <div className="bg-white rounded-xl  border h-fit border-gray-200 p-4">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Note Moyenne</h2>
            <p className="text-gray-500 text-sm">Basée sur {reviews.length} avis clients</p>
          </div>
          
          <div className="flex flex-col items-center mb-6">
            <div className="text-5xl font-bold text-gray-900 mb-2">{roundedAverage.toFixed(1)}</div>
            <div className="flex space-x-1 mb-4">
              {renderStars(averageRating)}
            </div>
            <p className="text-gray-600 text-sm">
              {averageRating >= 4.5 ? 'Excellent' : 
               averageRating >= 3.5 ? 'Bon' : 
               averageRating >= 2.5 ? 'Moyen' : 'Peut mieux faire'}
            </p>
          </div>

          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center">
                <div className="flex items-center w-16">
                  <span className="text-sm font-medium text-gray-700 w-4">{rating}</span>
                  <Star 
                    className="h-4 w-4 fill-yellow-400 text-yellow-400 " 
                    strokeWidth={2}
                  />
                </div>
                <div className="flex-1 mx-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400"
                    style={{
                      width: `${((ratingCounts[rating] || 0) / reviews.length) * 100}%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-500 w-8 text-right">
                  {ratingCounts[rating] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Tous les avis</h2>
            
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-200 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-600 font-medium">
                      {review.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-gray-900">{review.clientName}</h3>
                          <div className="flex items-center gap-2 mt-1">
                           
                            <span className="text-xs text-gray-500">
                              {new Date(review.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {renderStars(review.rating)}
                          <span className="ml-1 text-sm font-medium text-gray-900">
                            {review.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}