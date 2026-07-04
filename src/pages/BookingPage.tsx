import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getDoctorById } from '../api/doctors';
import { useAppointmentStore } from '../store/appointmentStore';
import { ChevronLeft, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const bookingSchema = z.object({
  patientName: z.string().min(2, 'Nom requis (min 2 caractères)'),
  patientPhone: z.string().min(8, 'Téléphone requis'),
  motif: z.string().min(5, 'Motif requis (min 5 caractères)'),
});

type BookingForm = z.infer<typeof bookingSchema>;

export default function BookingPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const addAppointment = useAppointmentStore((s) => s.addAppointment);

  const date = searchParams.get('date') || '';
  const time = searchParams.get('time') || '';

  const { data: doctor } = useQuery({
    queryKey: ['doctor', id],
    queryFn: () => getDoctorById(id!),
  });

  const { register, handleSubmit, formState: { errors } } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = (data: BookingForm) => {
    if (!doctor) return;
    const newAppointment = {
      id: `apt${Date.now()}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      doctorPhoto: doctor.photo,
      patientName: data.patientName,
      patientPhone: data.patientPhone,
      motif: data.motif,
      date,
      time,
      status: 'upcoming' as const,
      price: doctor.price,
    };
    addAppointment(newAppointment);
    navigate(`/confirmation/${newAppointment.id}`);
  };

  if (!doctor) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to={`/doctors/${id}`} className="flex items-center gap-1 text-[#00C896] hover:underline mb-6">
          <ChevronLeft size={18} /> Retour au profil
        </Link>

        <h1 className="text-2xl font-bold text-gray-800 mb-6">Prendre rendez-vous</h1>

        {/* Doctor summary */}
        <div className="bg-white rounded-xl shadow-md p-5 mb-6 flex items-center gap-4">
          <img src={doctor.photo} alt={doctor.name} className="w-14 h-14 rounded-full border-2 border-[#00C896]" />
          <div className="flex-1">
            <p className="font-bold text-gray-800">{doctor.name}</p>
            <p className="text-[#00C896] text-sm">{doctor.specialty}</p>
          </div>
          <div className="text-right text-sm">
            <p className="flex items-center gap-1 text-gray-600"><Calendar size={14} />{new Date(date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            <p className="flex items-center gap-1 text-gray-600 mt-1"><Clock size={14} />{time}</p>
            <p className="text-[#00C896] font-bold mt-1">{doctor.price.toLocaleString()} FCFA</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-md p-6 space-y-5">
          <h2 className="font-bold text-gray-700 text-lg">Vos informations</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
            <input
              {...register('patientName')}
              placeholder="Ex: Koffi Agossou"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C896]"
            />
            {errors.patientName && <p className="text-red-500 text-xs mt-1">{errors.patientName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone *</label>
            <input
              {...register('patientPhone')}
              placeholder="+229 97 XX XX XX"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C896]"
            />
            {errors.patientPhone && <p className="text-red-500 text-xs mt-1">{errors.patientPhone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Motif de consultation *</label>
            <textarea
              {...register('motif')}
              rows={4}
              placeholder="Décrivez brièvement votre motif de consultation..."
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C896] resize-none"
            />
            {errors.motif && <p className="text-red-500 text-xs mt-1">{errors.motif.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-[#00C896] text-white py-3 rounded-xl font-bold hover:bg-[#00b085] transition-colors"
          >
            Confirmer le rendez-vous
          </button>
        </form>
      </div>
    </div>
  );
}
