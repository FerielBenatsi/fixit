import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './navbar'
import hdr from '../assets/header.svg'
import { Search, ChevronDown } from "lucide-react";

function Header() {
    const [category, setCategory] = useState("");
  const [region, setRegion] = useState("");
  const [note, setNote] = useState("");


  const navigate = useNavigate();
 
  const handleSearch = () => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (region) params.append('region', region);
    if (note) params.append('note', note);
    navigate(`/artisans?${params.toString()}`);
  };


 
const options = {
  categories: [
    { value: "", label: "Catégorie" },
    { value: "Chauffage", label: "Chauffage" },
    { value: "Plomberie", label: "Plombier" },
    { value: "Peinture", label: "Peintre" }
  ],
  regions: [
    { value: "", label: "Région" },
    { value: "Bejaia, Algerie", label: "Bejaia" },
    { value: "Oran, Algerie", label: "Oran" },
    { value: "Alger, Algerie", label: "Alger" },
    { value: "Tizi Ouzou, Algerie", label: "Tizi Ouzou" },
    { value: "Constantine, Algerie", label: "Constantine" },
    { value: "Annaba, Algerie", label: "Annaba" },
    { value: "Tlemcen, Algerie", label: "Tlemcen" }
  ],
  notes: [
    { value: "", label: "Note minimale" },
    { value: "5", label: "5 étoiles" },
    { value: "4", label: "4+ étoiles" },
    { value: "3", label: "3+ étoiles" },
  ]
};

  return (



    <div className='bg-white '>
    <Navbar/>
    <div className='flex justify-between pt-10 mt-7 '>
        <div className='pl-10 mt-4'>
        <p className="text-gray-400 border text-[12px] inline-block rounded-[50px] border-gray-400 pl-2 pr-2">
        La platforme N°01 pour recrutement des artisans 
    </p>
        <h2 className="text-[48px] font-bold text-black mb-4">
        Votre <span className='text-[#4375F2]'>artisan de confiance</span> à portée de clic <span className='text-[#4375F2]'>!</span>
    </h2>
    <p className="text-black font-medium w-[600px] mb-6 text-[20px]" >
    Trouvez des artisans qualifiés pour tous  vos travaux et recrutez des professionnels en un clic !!
    </p>


    <div className="w-full max-w-4xl g-white rounded-full shadow-sm flex flex-col md:flex-row items-center pr-2 gap-2 border border-gray-200">
       
        <div className="w-full d:w-auto flex-1">
          <div className="relative">
      
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            >
              {options.categories.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            
       
            <div className="flex items-center justify-between px-4 py-2">
              <div className="flex flex-col items-start">
                <span className="text-xs text-gray-500">Catégorie</span>
                <span className="text-sm font-medium">
                  {category ? options.categories.find(opt => opt.value === category).label : "Selectionner"}
                </span>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="hidden md:block h-6 w-px bg-gray-300 mx-1"></div>

        {/* Sélecteur de Région (même structure) */}
        <div className="w-full md:w-auto flex-1">
          <div className="relative">
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            >
              {options.regions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            
            <div className="flex items-center justify-between px-4 py-2">
              <div className="flex flex-col items-start">
                <span className="text-xs text-gray-500">Région</span>
                <span className="text-sm font-medium">
                  {region ? options.regions.find(opt => opt.value === region).label : "Selectionner"}
                </span>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="hidden md:block h-6 w-px bg-gray-300 mx-1"></div>

        {/* Sélecteur de Note (même structure) */}
        <div className="w-full md:w-auto flex-1">
          <div className="relative">
            <select
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            >
              {options.notes.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            
            <div className="flex items-center justify-between px-4 py-2">
              <div className="flex flex-col items-start">
                <span className="text-xs text-gray-500">Note</span>
                <span className="text-sm font-medium">
                  {note ? options.notes.find(opt => opt.value === note).label : "Selectionner"}
                </span>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Bouton de Recherche */}
        <button
          onClick={handleSearch}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#4375F2] hover:bg-blue-500 text-white px-6 py-2 rounded-full transition-colors text-sm font-medium"
        >
          <Search className="h-4 w-4" />
          <span>Trouver un artisan</span>
        </button>
      </div>



   </div>









        <div className='w-full md:w-1/2 flex justify-center'>
            <img src={hdr} alt="" />
        </div>
    </div>
    </div>
  )
}

export default Header