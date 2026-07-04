import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Star, MapPin, Globe, Phone, Clock, Award, ChevronLeft } from 'lucide-react';
import { getDoctorById, getDoctorReviews } from '../api/doctors';
import { useState } from 'react';

export default function DoctorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');

  const { data: doctor, isLoading } = useQuery({
    queryKey: ['doctor', id],
    queryFn: () => getDoctorById(id!),
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', id],
    queryFn: () => getDoctorReviews(id!),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-[#00C896] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!doctor) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Médecin introuvable.</div>;
  }

  const availableDates = doctor.availabilities.map((a) => a.date);
  const selectedAvailability = doctor.availabilities.find((a) => a.date === selectedDate);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="flex items-center gap-1 text-[#00C896] hover:underline mb-6">
          <ChevronLeft size={18} /> Retour
        </Link>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <img src={doctor.photo} alt={doctor.name} className="w-28 h-28 rounded-2xl object-cover border-2 border-[#00C896]" />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-800">{doctor.name}</h1>
              <p className="text-[#00C896] font-semibold text-lg">{doctor.specialty}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                <span className="flex items-center gap-1"><MapPin size={14} />{doctor.city}</span>
                <span className="flex items-center gap-1"><Phone size={14} />{doctor.phone}</span>
                <span className="flex items-center gap-1"><Award size={14} />{doctor.experience} ans d'expérience</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {doctor.languages.map((lang) => (
                  <span key={lang} className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs">
                    <Globe size={11} />{lang}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <Star size={18} className="text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-xl text-gray-800">{doctor.rating}</span>
              </div>
              <p className="text-gray-400 text-sm">{doctor.reviewCount} avis</p>
              <p className="text-2xl font-bold text-[#00C896] mt-2">{doctor.price.toLocaleString()} FCFA</p>
            </div>
          </div>
          <p className="mt-4 text-gray-600 leading-relaxed">{doctor.bio}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Availability calendar */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-[#00C896]" /> Disponibilités
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {availableDates.map((date) => (
                <button
                  key={date}
                  onClick={() => { setSelectedDate(date); setSelectedSlot(''); }}
                  className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${selectedDate === date ? 'bg-[#00C896] text-white border-[#00C896]' : 'border-gray-200 text-gray-600 hover:border-[#00C896]'}`}
                >
                  {new Date(date).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}
                </button>
              ))}
            </div>
            {selectedAvailability && (
              <div>
                <p className="text-sm text-gray-500 mb-2">Créneaux disponibles :</p>
                <div className="grid grid-cols-3 gap-2">
                  {selectedAvailability.slots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 rounded-lg text-sm font-medium border transition-colors ${selectedSlot === slot ? 'bg-[#00C896] text-white border-[#00C896]' : 'border-gray-200 text-gray-600 hover:border-[#00C896]'}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {selectedDate && selectedSlot && (
              <Link
                to={`/booking/${doctor.id}?date=${selectedDate}&time=${selectedSlot}`}
                className="mt-4 w-full block text-center bg-[#00C896] text-white py-3 rounded-xl font-bold hover:bg-[#00b085] transition-colors"
              >
                Prendre RDV — {selectedSlot}
              </Link>
            )}
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Avis patients</h2>
            {reviews.length === 0 ? (
              <p className="text-gray-400 text-sm">Aucun avis pour le moment.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-700">{review.patientName}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={13} className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm">{review.comment}</p>
                    <p className="text-gray-400 text-xs mt-1">{new Date(review.date).toLocaleDateString('fr-FR')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
