import React from 'react'

function FeatureCard({ icon, title, description }) {
  return (
    <div className='flex justify-center '>
    <div className="bg-white p-4 rounded-lg shadow-md border w-85 border-gray-200 hover:shadow-lg transition-shadow">
    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div> 
   </div>
  )
}

export default FeatureCard