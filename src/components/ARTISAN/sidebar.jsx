import React from "react";
import { Users, UserRound, Hammer, AlertTriangle, ClipboardList, Home, LogOut } from "lucide-react";
import { User, Calendar, Briefcase, Clock, FileText, Star } from "lucide-react"
// Helper function pour combiner des classes CSS
const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

export default function Sidebar({ activeView, setActiveView, isOpen }) {
    const menuItems = [
        {
            label: "Profil",
          icon:  <User className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "profile",
        },
        {
            label: "Disponibilité",
          icon: <Clock className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "availability",
        },
        {
            label: "Expériences",
          icon: <Briefcase className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "portfolio",
        },
        {
            label: "Demandes",
          icon: <FileText className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "requests",
        },
        {
            label: "Traveaux",
          icon:  <Briefcase className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "projects",
        },
        {
            label: "Rendez-vous",
          icon:  <Calendar  className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "appointments",
        },
        {
          label: "Avis clients",
          icon: <Star   className={isOpen ? "h-6 w-6" : "h-6 w-6"} />,
          id: "reviews",
        },
      ];

  return (
    <div
      className={`flex h-full flex-col bg-white shadow-md transition-all duration-300 ${
        isOpen ? "w-55" : "w-16"
      }`}
    >
    

      {/* Navigation principale */}
      <nav className="flex-1 space-y-1 p-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              activeView === item.id
                ? "bg-blue-50 text-blue-500"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
            title={!isOpen ? item.label : ""}
          >
            {React.cloneElement(item.icon, {
              className: cn(
                "transition-all duration-300",
                item.icon.props.className // Conserve les classes originales
              ),
            })}
            {isOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Section profil utilisateur */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        {isOpen ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center font-bold">
                AD
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Artisan</p>
                <p className="text-xs text-gray-500">artisan@exemple.fr</p>
              </div>
            </div>
            <button
              className="p-2 rounded-full hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
              title="Déconnexion"
            >
              <LogOut className={isOpen ? "h-5 w-5" : "h-6 w-6"} /> {/* Icône LogOut aussi agrandie */}
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold mb-2">
              AD
            </div>
            <button
              className="p-2 rounded-full hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
              title="Déconnexion"
            >
              <LogOut className="h-6 w-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}