import React, { useState, useRef, useEffect } from "react";
import { Bell, ChevronDown, User, Menu } from "lucide-react";
import logo from '../../assets/logo.svg';
import { Link } from 'react-router-dom';


export default function AdminNavbar({ onToggleSidebar }) {
  const [notifications, setNotifications] = useState(notificationsData);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;


  
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);


  useEffect(() => {
    function handleClickOutside(event) {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notification) => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((notification) => ({ ...notification, read: true })));
  };

  return (
    <div className="border-b border-gray-300">
      <div className="flex h-16 items-center px-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 mr-2 rounded-md hover:bg-gray-100"
        >
          <Menu className="h-5 w-5" />
        </button>
        
        <Link to="/" className="flex items-center mr-4">
          <img 
            src={logo} 
            alt="Logo" 
            className="h-8 w-auto"
          />
        </Link>
        
        <div className="ml-auto flex items-center space-x-4">
         
          <div className="relative" ref={notificationsRef}>
            <button 
              className="p-2 rounded-full hover:bg-gray-100 relative"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {unreadCount}
                </span>
              )}
            </button>
            
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-50 border  border-blue-300">
                <div className="p-2 border-b border-b-gray-400 flex items-center justify-between">
                  <span className="font-medium">Notifications</span>
                  {unreadCount > 0 && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        markAllAsRead();
                      }} 
                      className="text-xs text-gray-500 hover:text-gray-700"
                    >
                      Tout marquer comme lu
                    </button>
                  )}
                </div>
                
                {notifications.length > 0 ? (
                  <div className="divide-y max-h-96 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-3 text-left  border-b-gray-200  cursor-pointer ${!notification.read ? "bg-blue-50" : ""}`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="font-medium">{notification.title}</div>
                        <div className="text-sm text-gray-500">{notification.description}</div>
                        <div className="mt-1 text-xs text-gray-400">{notification.time}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-sm text-gray-500">Aucune nouvelle notification</div>
                )}
              </div>
            )}
          </div>

          {/* Menu Profil */}
          <div className="relative" ref={profileRef}>
            <button 
              className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-xs font-medium">AD</span>
              </div>
              <div className="flex flex-col items-start text-sm">
                <span className="font-medium">Administrateur</span>
              </div>
              <ChevronDown className="h-4 w-4 opacity-50" />
            </button>
            
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg z-50 border border-gray-200">
                <div className="p-2">
                  <div className="px-2 py-1 font-medium">Mon Compte</div>
                  <div className="border-t my-1"></div>
                  <div className="px-2 py-1 hover:bg-gray-100 flex items-center cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </div>
                  <div className="px-2 py-1 hover:bg-gray-100 cursor-pointer">Paramètres</div>
                  <div className="border-t my-1"></div>
                  <div className="px-2 py-1 hover:bg-gray-100 cursor-pointer">Déconnexion</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const notificationsData = [
  {
    id: 1,
    title: "Nouveau client inscrit",
    description: "Jean Dupont s'est inscrit en tant que nouveau client",
    time: "il y a 2 minutes",
    read: false,
  },
  {
    id: 2,
    title: "Projet terminé",
    description: "Le projet de rénovation de salle de bain a été marqué comme terminé",
    time: "il y a 1 heure",
    read: false,
  },
  {
    id: 3,
    title: "Nouveau signalement soumis",
    description: "Un nouveau signalement concernant un problème de qualité a été soumis",
    time: "il y a 3 heures",
    read: true,
  },
  {
    id: 4,
    title: "Disponibilité d'artisan mise à jour",
    description: "Thomas Dubois a mis à jour son statut de disponibilité",
    time: "Hier",
    read: true,
  },
];