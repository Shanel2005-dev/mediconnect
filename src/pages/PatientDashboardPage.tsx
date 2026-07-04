import { useAppointmentStore } from '../store/appointmentStore';
import { useAuthStore } from '../store/authStore';
import { Calendar, Clock, CheckCircle, XCircle, User, Phone, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusConfig = {
  upcoming: { label: 'À venir', color: 'bg-blue-50 text-blue-700', icon: <Clock size={14} /> },
  completed: { label: 'Terminé', color: 'bg-green-50 text-green-700', icon: <CheckCircle size={14} /> },
  cancelled: { label: 'Annulé', color: 'bg-red-50 text-red-700', icon: <XCircle size={14} /> },
};

export default function PatientDashboardPage() {
  const { user } = useAuthStore();
  const { appointments, cancelAppointment } = useAppointmentStore();

  const upcoming = appointments.filter((a) => a.status === 'upcoming');
  const history = appointments.filter((a) => a.status !== 'upcoming');

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#00C896] to-[#009970] rounded-2xl text-white p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Bonjour, {user?.name} 👋</h1>
              <p className="opacity-90">{user?.email}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { label: 'RDV à venir', value: upcoming.length },
              { label: 'Consultations', value: appointments.filter(a => a.status === 'completed').length },
              { label: 'Médecins vus', value: new Set(appointments.filter(a => a.status === 'completed').map(a => a.doctorId)).size },
            ].map((stat, i) => (
              <div key={i} className="bg-white/20 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming appointments */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Rendez-vous à venir</h2>
          {upcoming.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center text-gray-400">
              <Calendar size={40} className="mx-auto mb-3 opacity-40" />
              <p>Aucun rendez-vous à venir.</p>
              <Link to="/" className="text-[#00C896] hover:underline text-sm mt-2 inline-block">Prendre un rendez-vous</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {upcoming.map((apt) => (
                <div key={apt.id} className="bg-white rounded-xl shadow-md p-5">
                  <div className="flex items-center gap-4">
                    <img src={apt.doctorPhoto} alt={apt.doctorName} className="w-12 h-12 rounded-full border-2 border-[#00C896]" />
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{apt.doctorName}</p>
                      <p className="text-[#00C896] text-sm">{apt.doctorSpecialty}</p>
                      <div className="flex gap-4 mt-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar size={12} />{new Date(apt.date).toLocaleDateString('fr-FR')}</span>
                        <span className="flex items-center gap-1"><Clock size={12} />{apt.time}</span>
                        <span className="flex items-center gap-1"><Phone size={12} />{apt.patientPhone}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#00C896]">{apt.price.toLocaleString()} FCFA</p>
                      <button
                        onClick={() => cancelAppointment(apt.id)}
                        className="text-red-400 hover:text-red-600 text-xs mt-2 hover:underline"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t text-sm text-gray-500">
                    <span className="font-medium">Motif :</span> {apt.motif}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* History */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4">Historique</h2>
          {history.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center text-gray-400">
              <p>Aucun historique.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((apt) => {
                const cfg = statusConfig[apt.status];
                return (
                  <div key={apt.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4">
                    <img src={apt.doctorPhoto} alt={apt.doctorName} className="w-10 h-10 rounded-full opacity-80" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-700">{apt.doctorName}</p>
                      <p className="text-xs text-gray-400">{new Date(apt.date).toLocaleDateString('fr-FR')} — {apt.time}</p>
                    </div>
                    <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
                      {cfg.icon} {cfg.label}
                    </span>
                    {apt.status === 'completed' && (
                      <button className="text-yellow-500 hover:text-yellow-600">
                        <Star size={18} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
