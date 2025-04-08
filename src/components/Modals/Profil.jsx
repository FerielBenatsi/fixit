import React from 'react';
import { useState } from "react";
import { createRoot } from "react-dom/client";

function ArtisanProfile({ artisan, isOpen, onClose }) {
  if (!isOpen) return null;
  const [selectedImage, setSelectedImage] = useState(null);
  const [isContactRevealed, setIsContactRevealed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    requestQuote: false,
  });
  const [activeTab, setActiveTab] = useState("availability"); // État pour gérer les onglets

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setFormData((prev) => ({ ...prev, requestQuote: e.target.checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsContactRevealed(true);
  };

  return (
    <div
      style={{
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)', // Pour Safari
        backgroundColor: 'rgba(107, 114, 128, 0.5)', // Gris semi-transparent
      }}
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      {/* Conteneur principal du popup */}
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
        {/* En-tête de la modal */}
        <div className="border-b border-gray-300 p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">Profil de l'artisan</h2>
              <p className="text-gray-500">
                Consultez les informations détaillées et envoyez une demande de recrutement
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
        {/* En-tête du profil */}
        <div className="bg-gray-100 rounded-lg p-6 m-6">
          <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
            <div className="relative h-28 w-28 rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img
                src={artisan.imageUrl || "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXVzZXIiPjxwYXRoIGQ9Ik0xOSAyMXYtMmE0IDQgMCAwIDAtNC00SDlhNCA0IDAgMCAwLTQgNHYyIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSI3IiByPSI0Ii8+PC9zdmc+"}
                alt={artisan.name}
                className="object-cover h-full w-full"
              />
            </div>
            <div className="text-center md:text-left space-y-2 flex-1">
              <h2 className="text-2xl font-bold">{artisan.name}</h2>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                {artisan.domains.map((domain, index) => (
              <span 
                key={index} 
               
              >
                {domain}
              </span>
            ))}
                </span>
                <div className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-medium">{artisan.note}/5</span>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-gray-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{artisan.location}</span>
              </div>
            </div>
            {/* Informations de contact */}
            <div className={`space-y-2 text-right relative ${isContactRevealed ? "" : "blur-sm select-none"}`}>
              <div className="flex items-center justify-end gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="font-medium">{artisan.phone}</span>
              </div>
              <div className="flex items-center justify-end gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-gray-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="font-medium">{artisan.email}</span>
              </div>
              {!isContactRevealed && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/50 rounded-lg">
                  <p className="text-sm text-gray-500 italic px-4 py-2 bg-white/80 rounded-md">
                    Coordonnées visibles après demande
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          {/* Colonne de gauche - Informations et onglets */}
          <div className="md:col-span-2">
            <div className="flex border-b border-gray-300 mb-4">
              <button
                onClick={() => setActiveTab("availability")}
                className={`flex-1 py-2 px-4 text-center border-b-2 ${
                  activeTab === "availability" ? "border-blue-500 font-medium" : "border-transparent text-gray-500"
                } flex items-center justify-center`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                Disponibilités
              </button>
              <button
                onClick={() => setActiveTab("experience")}
                className={`flex-1 py-2 px-4 text-center border-b-2 ${
                  activeTab === "experience" ? "border-blue-500 font-medium" : "border-transparent text-gray-500"
                } flex items-center justify-center`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
                Expériences
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`flex-1 py-2 px-4 text-center border-b-2 ${
                  activeTab === "reviews" ? "border-blue-500 font-medium" : "border-transparent text-gray-500"
                } flex items-center justify-center`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                    clipRule="evenodd"
                  />
                </svg>
                Avis
              </button>
            </div>
            {/* Contenu des onglets */}
            <div className="space-y-4">
              {activeTab === "availability" && (
                <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
                  <div className="border-b border-gray-300 p-4">
                    <h3 className="flex items-center text-lg font-semibold">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2 text-blue-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Horaires de disponibilité
                    </h3>
                    <p className="text-sm text-gray-500">
                      Jours et heures où l'artisan peut intervenir
                    </p>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {artisan.availability.map((slot, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center p-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-medium">{slot.day}</span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              slot.hours === "Indisponible"
                                ? "bg-red-100 text-red-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {slot.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === "experience" && (
                <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
                  <div className="border-b border-gray-300 p-4">
                    <h3 className="flex items-center text-lg font-semibold">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2 text-blue-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Expériences professionnelles
                    </h3>
                    <p className="text-sm text-gray-500">
                      Détails sur les expériences de l'artisan
                    </p>
                  </div>
                  <div className="p-4">
                    <ul className="space-y-2">
                      {artisan.portfolio.map((exp, index) => (
                        <li key={index} className="flex items-center gap-2">
                         
                          <div>
                          <div>
                          <h3 className="text-lg font-semibold">{exp.title}</h3>
                          <p className="text-muted-foreground mt-1">{exp.description}</p>
                        </div>


                        {/* Photos des expériences */}
                       

<div>
  <h4 className="text-sm font-medium mb-3 flex items-center">
    <span className="mr-2">📷</span> Photos des réalisations:
  </h4>
  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
    {exp.images.map((photo, photoIndex) => (
      <div
        key={photoIndex}
        className="relative aspect-video rounded-md overflow-hidden border shadow-sm cursor-pointer"
        onClick={() => setSelectedImage(photo)}
      >
        <img
          src={photo || "/placeholder.svg"}
          alt={`${exp.title} - photo ${photoIndex + 1}`}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
        />
      </div>
    ))}
  </div>

  {/* Popup d'image */}
  {selectedImage && (
    <div  style={{
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)', // Pour Safari
        backgroundColor: 'rgba(107, 114, 128, 0.5)', // Gris semi-transparent
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm"
      onClick={() => setSelectedImage(null)}
    >
      <div className="relative max-w-full max-h-full" onClick={e => e.stopPropagation()}>
        <img
          src={selectedImage}
          alt="Agrandissement"
          className="max-w-[90vw] max-h-[90vh] object-contain rounded-md"
        />
        
      </div>
    </div>
  )}
</div>
                        
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              {activeTab === "reviews" && (
                <div className="bg-white rounded-lg border border-gray-300 shadow-sm">
                  <div className="border-b border-gray-300 p-4">
                    <h3 className="flex items-center text-lg font-semibold">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2 text-blue-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Avis des clients
                    </h3>
                    <p className="text-sm text-gray-500">
                      Retours des clients ayant travaillé avec cet artisan
                    </p>
                  </div>
                  <div className="p-4">
                    <ul className="space-y-2">
                      {artisan.comments.map((review, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-yellow-400"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <div>
                            <p className="font-medium">{review.comment}</p>
                            <p className="text-sm text-gray-500">
                              {review.author} - {review.date}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Colonne de droite - Formulaire de recrutement */}
          <div>
            <div className="sticky top-6 bg-white rounded-lg border border-gray-300 shadow-sm">
              <div className="bg-blue-50 rounded-t-lg p-4 border-b border-gray-300">
                <h3 className="text-lg font-semibold">Demande de recrutement</h3>
                <p className="text-sm text-gray-500">
                  Contactez cet artisan pour votre projet
                </p>
              </div>
              <div className="p-6">
                {isContactRevealed ? (
                  <div className="text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-green-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-green-600">
                      Demande envoyée avec succès !
                    </h3>
                    <p>
                      Vous pouvez maintenant contacter {artisan.name} directement via
                      les coordonnées affichées.
                    </p>
                    {formData.requestQuote && (
                      <div className="mt-4 p-3 bg-gray-100 rounded-md text-sm">
                        <p className="font-medium">Devis demandé</p>
                        <p className="text-gray-500">
                          L'artisan vous contactera prochainement pour établir un
                          devis détaillé.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Votre nom
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Votre email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Votre téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Votre message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                      />
                    </div>
                    {/* Checkbox pour demander un devis */}
                    <div className="flex items-start space-x-2 mt-4 p-3 bg-gray-100/50 rounded-md">
                      <input
                        type="checkbox"
                        id="requestQuote"
                        checked={formData.requestQuote}
                        onChange={handleCheckboxChange}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 mt-1"
                      />
                      <div>
                        <label
                          htmlFor="requestQuote"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Demander un devis détaillé
                        </label>
                        <p className="text-xs text-gray-500 mt-1">
                          L'artisan vous contactera pour établir un devis
                          personnalisé pour votre projet.
                        </p>
                      </div>
                    </div>
                  </form>
                )}
              </div>
              <div className="bg-gray-100/30 rounded-b-lg p-4 border-t border-gray-300">
                {!isContactRevealed && (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md shadow-sm"
                  >
                    Envoyer la demande
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default ArtisanProfile;