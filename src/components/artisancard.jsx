import React from 'react'
import add from '../assets/add-circle.svg'
function Artisancard({artisan}) {
    return(
<div className="border w-90 border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
    <div className="p-3">
      <div className="flex items-center gap-2">
        <div className="relative h-12 w-12 rounded-full overflow-hidden">
          <img
            src={artisan.imageUrl}
            alt={artisan.name}
            width={48}
            height={48}
            className="object-cover"
          />
        </div>
        <div className='flex-1 min-w-0'>
          <h3 className="font-medium text-sm truncate">{artisan.name}</h3>
          <p className="text-sm text-[#4375F2]">{artisan.location}</p>
        </div>
      </div>

      <div className="flex items-center mt-1 space-x-1">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(artisan.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"
              }`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                clipRule="evenodd"
              />
            </svg>
          ))}
        </div >
        <span className="ml-2 text-sm">{artisan.rating}</span>
      </div>

      <div className="mt-1">
        <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${artisan.badgeColor}`}>
          {artisan.badge}
        </span>
      </div>

      <p className="mt-2 text-xs line-clamp-2 text-gray-600">{artisan.description}</p>

      <div className="mt-3">
          <h4 className="text-sm font-medium mb-1">Domaines d'intervention :</h4>
          <div className="flex flex-wrap gap-2">
            {artisan.domains.map((domain, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>



      <div className="mt-4">
      
        <button className="inline-flex items-center justify-center rounded-[50px] text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-9 px-3 py-1 w-full">
          <img src={add}     width={12}
            height={12} className='mr-2'
            />
        Recruter Artisan
        </button>
      </div>
    </div>
  </div>
  )
}

export default Artisancard;