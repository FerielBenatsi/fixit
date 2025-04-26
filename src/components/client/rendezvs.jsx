

import { useState } from "react"
import { Calendar, MapPin } from "lucide-react"

export default function AppointmentsSection() {
  const [appointments, setAppointments] = useState([
    {
        id: 1,
        artisanName: "Sophie Martin",
        specialty: "Électricienne",
        service: "Installation prises électriques",
        date: "2025-05-10",
        time: "14:00",
        location: "123 Rue amizour,Bejaia",
        status: "upcoming",
      },
      {
        id: 2,
        artisanName: "Marie Petit",
        specialty: "Peintre",
        service: "Peinture salon et salle à manger",
        date: "2025-05-15",
        time: "09:00",
        location: "123 Rue amizour,Bejaia",
        status: "upcoming",
      },
      {
        id: 3,
        artisanName: "Jean Dupont",
        specialty: "Plombier",
        service: "Évaluation travaux salle de bain",
        date: "2025-04-15",
        time: "10:30",
        location: "123 Rue amizour,Bejaia",
        status: "completed",
      },
      {
        id: 4,
        artisanName: "Thomas Dubois",
        specialty: "Menuisier",
        service: "Prise de mesures pour étagères",
        date: "2025-03-10",
        time: "16:00",
        location: "123 Rue amizour,Bejaia",
        status: "completed",
      },
 
  ])

  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [activeTab, setActiveTab] = useState('upcoming')

  const upcomingAppointments = appointments.filter(app => app.status === "upcoming")
  const completedAppointments = appointments.filter(app => app.status === "completed")

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Mes rendez-vous</h1>
      </div>
      <div className="pt-6">
          <div className="flex space-x-2 mb-6 bg-gray-200 w-fit p-1">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-4 py-2 flex items-center font-medium ${
                activeTab === 'upcoming' 
                  ? 'bg-white' 
                  : 'text-gray-500'
              }`}
            >
              À venir
              <span className="ml-2 bg-gray-200 text-gray-800 rounded-full px-2 py-1 text-xs">
                {upcomingAppointments.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`px-4 py-2 flex items-center font-medium  ${
                activeTab === 'completed' 
                 ? 'bg-white' 
                  : 'text-gray-500'
              }`}
            >
              Passés
              <span className="ml-2 bg-gray-200 text-gray-800 rounded-full px-2 py-1 text-xs">
                {completedAppointments.length}
              </span>
            </button>
          </div>

      <div className="bg-white rounded-lg border border-gray-200 ">
        <div className="p-6 ">
          <h2 className="text-lg font-semibold text-gray-900">Gestion des rendez-vous</h2>
          <p className="text-sm text-gray-500 mt-1">Consultez et gérez vos rendez-vous avec les artisans</p>
        </div>
        

          {activeTab === 'upcoming' ? (
            <div className=" rounded-lg overflow-hidden p-6">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {['Artisan', 'Spécialité', 'Service', 'Date', 'Heure', 'Actions'].map((header) => (
                      <th 
                        key={header}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {upcomingAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="px-6 py-4 whitespace-nowrap font-medium">
                        {appointment.artisanName}
                      </td>
                      <td className="ppx-6 py-4 whitespace-nowrap text-gray-500">
                        {appointment.specialty}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {appointment.service}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {new Date(appointment.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500" >
                        {appointment.time}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-gray-500">
                        <button
                          onClick={() => setSelectedAppointment(appointment)}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <Calendar className="h-4 w-4 text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-lg overflow-hidden p-6">
              <table className=" min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {['Artisan', 'Spécialité', 'Service', 'Date', 'Heure'].map((header) => (
                      <th 
                        key={header}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase "
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {completedAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="px-6 py-4 whitespace-nowrap  font-medium text-gray-900">
                        {appointment.artisanName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 ">
                        {appointment.specialty}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {appointment.service}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {new Date(appointment.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                        {appointment.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {selectedAppointment && (
        <div     style={{
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(107, 114, 128, 0.5)',
          }}
        className="fixed inset-0  bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold">Détails du rendez-vous</h3>
              <p className="text-sm text-gray-500 mt-1">
                Rendez-vous avec {selectedAppointment.artisanName} pour {selectedAppointment.service}
              </p>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="font-medium">
                    {new Date(selectedAppointment.date).toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-gray-500">à {selectedAppointment.time}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="font-medium">Adresse</p>
                  <p className="text-sm text-gray-500">{selectedAppointment.location}</p>
                </div>
              </div>
              
              <div>
                <p className="font-medium">Service:</p>
                <p className="text-sm text-gray-900 mt-1">{selectedAppointment.service}</p>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="px-4 py-2 border border-gray-200  rounded-md hover:bg-gray-200"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}