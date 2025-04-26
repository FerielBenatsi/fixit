import React from "react";
import {  LogOut } from "lucide-react";
import { User, Calendar, Briefcase, Clock,Receipt, FileText, Star } from "lucide-react"

// Helper function pour combiner des classes CSS
const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

export default function Sidebar({ activeView, setActiveView, isOpen }) {
    const menuItems = [
        {
            title: "Mon profil",
            icon: <User   className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
            id: "profile",
          },
        {
          title: "Mes demandes",
          icon: < FileText   className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "requests",
        },
        {
          title: "Mes traveaux",
          icon:  <Briefcase className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "projects",
        },
        {
          title: "Rendez-vous",
          icon:< Calendar  className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "appointments",
        },
        {
          title: "Devis",
          icon: < Receipt className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "quotes",
        },
        {
          title: "Mes avis",
          icon:< Star  className={isOpen ? "h-5 w-5" : "h-6 w-6"} />,
          id: "reviews",
        },
      
      ]
    ;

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
            title={!isOpen ? item.title : ""}
          >
            {React.cloneElement(item.icon, {
              className: cn(
                "transition-all duration-300",
                item.icon.props.className // Conserve les classes originales
              ),
            })}
            {isOpen && <span>{item.title}</span>}
          </button>
        ))}
      </nav>

      {/* Section profil utilisateur */}
    
    </div>
  );
}