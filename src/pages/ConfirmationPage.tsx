import { useParams, Link } from 'react-router-dom';
import { useAppointmentStore } from '../store/appointmentStore';
import { CheckCircle, Calendar, Clock, User, Phone, FileText, Home } from 'lucide-react';

export default function ConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const appointments = useAppointmentStore((s) => s.appointments);
  const appointment = appointments.find((a) => a.id === id);

  if (!appointment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Rendez-vous introuvable.</p>
          <Link to="/" className="text-[#00C896] hover:underline">Retour à l'accueil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Success icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 rounded-full mb-4">
            <CheckCircle size={48} className="text-[#00C896]" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Rendez-vous confirmé !</h1>
          <p className="text-gray-500 mt-2">Vous recevrez une confirmation par SMS au numéro indiqué.</p>
        </div>

        {/* Appointment card */}
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b">
            <img src={appointment.doctorPhoto} alt={appointment.doctorName} className="w-14 h-14 rounded-full border-2 border-[#00C896]" />
            <div>
              <p className="font-bold text-gray-800">{appointment.doctorName}</p>
              <p className="text-[#00C896] text-sm">{appointment.doctorSpecialty}</p>
            </div>
          </div>

          {[
            { icon: <Calendar size={16} className="text-[#00C896]" />, label: 'Date', value: new Date(appointment.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) },
            { icon: <Clock size={16} className="text-[#00C896]" />, label: 'Heure', value: appointment.time },
            { icon: <User size={16} className="text-[#00C896]" />, label: 'Patient', value: appointment.patientName },
            { icon: <Phone size={16} className="text-[#00C896]" />, label: 'Téléphone', value: appointment.patientPhone },
            { icon: <FileText size={16} className="text-[#00C896]" />, label: 'Motif', value: appointment.motif },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-0.5">{item.icon}</div>
              <div>
                <p className="text-xs text-gray-400">{item.label}</p>
                <p className="text-gray-700 font-medium text-sm">{item.value}</p>
              </div>
            </div>
          ))}

          <div className="pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">Montant à payer</span>
              <span className="text-xl font-bold text-[#00C896]">{appointment.price.toLocaleString()} FCFA</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4 mt-6">
          <button className="flex-1 border-2 border-[#00C896] text-[#00C896] py-3 rounded-xl font-bold hover:bg-green-50 transition-colors flex items-center justify-center gap-2">
            <Calendar size={18} /> Ajouter au calendrier
          </button>
          <Link to="/dashboard" className="flex-1 bg-[#00C896] text-white py-3 rounded-xl font-bold hover:bg-[#00b085] transition-colors flex items-center justify-center gap-2">
            <Home size={18} /> Mon espace
          </Link>
        </div>
      </div>
    </div>
  );
}
