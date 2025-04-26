import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/Admin/navbarad";
import AdminSidebar from "../components/Admin/sidebar";
import ArtisansManagement from "../components/Admin/ArtisansManagement";
import ClientsManagement from "../components/Admin/ClientsManagement";
import ReportsManagement from "../components/Admin/ReportsManagement";
import WorkStatusManagement from "../components/Admin/WorkStatusManagement";
export default function Admindashbord() {
  const [activeView, setActiveView] = useState("artisans");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Contenu dynamique basé sur la vue active
  const renderActiveView = () => {
    switch (activeView) {
      case "artisans":
        return <ArtisansManagement />;
      case "clients":
        return <ClientsManagement/>;
      case "reports":
        return <ReportsManagement/>;
      case "workStatus":
        return  <WorkStatusManagement/>;
      default:
        return <ArtisansManagement />; // Vue par défaut
    }
  };

  return (
    <div className="admin-layout flex flex-col h-screen">
      <AdminNavbar onToggleSidebar={toggleSidebar} />
      
      <div className="flex flex-1 overflow-hidden">
        <AdminSidebar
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