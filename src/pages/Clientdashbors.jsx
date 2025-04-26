import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from '../components/client/navbar';
import Sidebar from '../components/client/sidebar'
import Profile from '../components/client/profile'
import RequestsSection from '../components/client/demandes'
import RNSection from '../components/client/rendezvs'
import ProjectsSection from '../components/client/traveaux'
import ReviewsSection from '../components/client/avis'
import QuotesSection from '../components/client/devis'
export default function Clientdashbord() {
  const [activeView, setActiveView] = useState("artisans");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Contenu dynamique basé sur la vue active
  const renderActiveView = () => {
    switch (activeView) {
      case "profile":
        return <Profile/>;
      case "requests":
        return <RequestsSection/>;
      case "projects":
        return <ProjectsSection />;
      case "appointments":
        return  <RNSection/>;
        case "quotes":
        return  <QuotesSection/>;
      
          case "reviews":
            return  <ReviewsSection/>;
      default:
        return <Profile/>; // Vue par défaut
    }
  };

  return (
    <div className="admin-layout flex flex-col h-screen">
      <Navbar onToggleSidebar={toggleSidebar} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          isOpen={isSidebarOpen}
          onToggle={toggleSidebar}
        />

        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
          <main className="flex-1 overflow-y-auto ">
            {renderActiveView()} 
          </main>
        </div>
      </div>
    </div>
  );
}