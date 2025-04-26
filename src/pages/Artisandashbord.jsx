import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import ReviewsSection from '../components/ARTISAN/avis';
import Sidebar from '../components/ARTISAN/sidebar';
import Navbar from '../components/ARTISAN/navbar'
import AvailabilitySection from '../components/ARTISAN/dispo'
import ProfileSection from '../components/ARTISAN/profile'
import PortfolioSection from '../components/ARTISAN/experience';
import RequestsSection from '../components/ARTISAN/demandes';
import ProjectsSection from '../components/ARTISAN/Traveaux';
import AppointmentsSection from '../components/ARTISAN/rendezvous'
export default function Artisandashbord() {
  const [activeView, setActiveView] = useState("artisans");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Contenu dynamique basé sur la vue active
  const renderActiveView = () => {
    switch (activeView) {
      case "profile":
        return <ProfileSection/>;
      case "availability":
        return <AvailabilitySection />;
      case "portfolio":
        return <PortfolioSection />;
      case "requests":
        return  <RequestsSection/>;
        case "projects":
        return  <ProjectsSection/>;
        case "appointments":
          return  <AppointmentsSection/>;
          case "reviews":
            return  <ReviewsSection/>;
      default:
        return <ProfileSection/>; // Vue par défaut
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