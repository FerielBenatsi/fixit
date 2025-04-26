import { useState } from "react";
import { Clock, Check, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function AppointmentsSection() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      clientName: "Sophie Petit",
      service: "Installation chauffe-eau",
      date: "2025-05-18",
      time: "10:00",
      status: "upcoming",
    },
    {
      id: 2,
      clientName: "Thomas Dubois",
      service: "Consultation rénovation",
      date: "2025-05-20",
      time: "14:30",
      status: "upcoming",
    },
    {
      id: 3,
      clientName: "Marie Martin",
      service: "Devis salle de bain",
      date: "2025-05-15",
      time: "09:00",
      status: "completed",
    },
    {
      id: 4,
      clientName: "Lucas Bernard",
      service: "Réparation fuite",
      date: "2025-05-10",
      time: "16:00",
      status: "completed",
    },
  ]);

  const [date, setDate] = useState(new Date());
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const [isRescheduleDialogOpen, setIsRescheduleDialogOpen] = useState(false);
  const [newTime, setNewTime] = useState("");
  const [activeTab, setActiveTab] = useState("upcoming");

  // Générer des créneaux horaires de 8h à 18h par intervalles de 30 minutes
  const timeSlots = [];
  for (let hour = 8; hour <= 18; hour++) {
    for (const minute of [0, 30]) {
      timeSlots.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
    }
  }

  const handleReschedule = (appointment) => {
    const appointmentDate = new Date(`${appointment.date}T${appointment.time}`);
    const now = new Date();
    const diffInHours = (appointmentDate - now) / (1000 * 60 * 60);

    if (diffInHours < 72 && diffInHours > 0) {
      alert("Impossible de reprogrammer un rendez-vous prévu dans moins de 72 heures");
      return;
    }

    setCurrentAppointment(appointment);
    setDate(new Date(appointment.date));
    setNewTime(appointment.time);
    setIsRescheduleDialogOpen(true);
  };

  const handleRescheduleSubmit = () => {
    setAppointments(
      appointments.map(app => 
        app.id === currentAppointment.id
          ? {
              ...app,
              date: format(date, 'yyyy-MM-dd'),
              time: newTime
            }
          : app
      )
    );
    setIsRescheduleDialogOpen(false);
  };

  const handleComplete = (appointmentId) => {
    setAppointments(
      appointments.map(app => 
        app.id === appointmentId 
          ? { ...app, status: "completed" } 
          : app
      )
    );
  };

  const upcomingAppointments = appointments.filter(app => app.status === "upcoming");
  const completedAppointments = appointments.filter(app => app.status === "completed");

  const formatAppointmentDate = (dateString) => {
    return format(new Date(dateString), 'EEEE d MMMM yyyy', { locale: fr });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Gestion des rendez-vous</h1>

      {/* Onglets */}
      <div className="flex bg-gray-100 mb-6 p-1 w-fit">
        <button
          className={`py-2 px-4 font-medium ${activeTab === "upcoming" ? "bg-white " : "text-gray-500"}`}
          onClick={() => setActiveTab("upcoming")}
        >
          À venir <span className="ml-2 bg-gray-200 text-gray-800 rounded-full px-2 py-1 text-xs">{upcomingAppointments.length}</span>
        </button>
        <button
          className={`py-2 px-4 font-medium ${activeTab === "completed" ? "bg-white " : "text-gray-500"}`}
          onClick={() => setActiveTab("completed")}
        >
          Terminés <span className="ml-2 bg-gray-200 text-gray-800 rounded-full px-2 py-1 text-xs">{completedAppointments.length}</span>
        </button>
      </div>

      {/* Contenu des onglets */}
      <div className="bg-white rounded-lg  border border-gray-200 overflow-hidden">
        {/* Rendez-vous à venir */}
        {activeTab === "upcoming" && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Rendez-vous à venir</h2>
            {upcomingAppointments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Heure</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {upcomingAppointments.map(appointment => (
                      <tr key={appointment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{appointment.clientName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{appointment.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{formatAppointmentDate(appointment.date)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{appointment.time}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleReschedule(appointment)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                              title="Reprogrammer"
                            >
                              <Clock className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleComplete(appointment.id)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-full"
                              title="Marquer comme terminé"
                            >
                              <Check className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">Aucun rendez-vous à venir</div>
            )}
          </div>
        )}

        {/* Rendez-vous terminés */}
        {activeTab === "completed" && (
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Rendez-vous terminés</h2>
            {completedAppointments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Heure</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {completedAppointments.map(appointment => (
                      <tr key={appointment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{appointment.clientName}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{appointment.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{formatAppointmentDate(appointment.date)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{appointment.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">Aucun rendez-vous terminé</div>
            )}
          </div>
        )}
      </div>

      {/* Modal de reprogrammation */}
      {isRescheduleDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold">Reprogrammer le rendez-vous</h2>
              <p className="text-gray-600 mt-1">
                {currentAppointment && `${currentAppointment.service} avec ${currentAppointment.clientName}`}
              </p>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Nouvelle date</label>
                <div className="border border-gray-300 rounded-md p-2">
                  <input
                    type="date"
                    value={format(date, 'yyyy-MM-dd')}
                    onChange={(e) => setDate(new Date(e.target.value))}
                    min={format(new Date(), 'yyyy-MM-dd')}
                    className="w-full"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {format(date, 'EEEE d MMMM yyyy', { locale: fr })}
                </p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Nouvelle heure</label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2"
                >
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setIsRescheduleDialogOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={handleRescheduleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}