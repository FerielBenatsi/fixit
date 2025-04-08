"use client"
import { useState } from "react"

export function ArtisanPortfolioForm({ formData, updateFormData, onBack, onNext }) {
  const [images, setImages] = useState([])

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    // Traitement des images (prévisualisation, upload, etc.)
    setImages([...images, ...files])
    updateFormData({ portfolio: [...formData.portfolio, ...files] })
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">Portfolio (Optionnel)</h3>
      <p className="text-sm text-gray-500">
        Ajoutez des photos de vos réalisations pour attirer plus de clients
      </p>

      <div className="border-2 border-dashed rounded-lg p-4 text-center">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="portfolio-upload"
        />
        <label
          htmlFor="portfolio-upload"
          className="cursor-pointer block"
        >
          <div className="flex flex-col items-center justify-center py-8">
            <UploadIcon className="h-10 w-10 text-gray-400 mb-2" />
            <p>Glissez-déposez vos images ou cliquez pour parcourir</p>
            <p className="text-xs text-gray-500 mt-1">Formats supportés: JPG, PNG (max 5MB)</p>
          </div>
        </label>
      </div>

      {/* Prévisualisation des images */}
      <div className="grid grid-cols-3 gap-2">
        {images.map((image, index) => (
          <div key={index} className="relative">
            <img
              src={URL.createObjectURL(image)}
              alt={`Preview ${index}`}
              className="h-24 w-full object-cover rounded"
            />
            <button
              type="button"
              onClick={() => {
                const newImages = [...images]
                newImages.splice(index, 1)
                setImages(newImages)
              }}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 border rounded hover:bg-gray-100"
        >
          Retour
        </button>
        <button
          type="button"
          onClick={onNext}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {images.length > 0 ? 'Continuer' : 'Passer cette étape'}
        </button>
      </div>
    </div>
  )
}