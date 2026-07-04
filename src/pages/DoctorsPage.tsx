import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal } from 'lucide-react';
import { getDoctors } from '../api/doctors';
import DoctorCard from '../components/DoctorCard';
import { specialties, cities } from '../data/mock';

export default function DoctorsPage() {
  const [specialty, setSpecialty] = useState('');
  const [city, setCity] = useState('');
  const [applied, setApplied] = useState<{ specialty?: string; city?: string }>({});

  const { data: doctors = [], isLoading } = useQuery({
    queryKey: ['doctors', applied],
    queryFn: () => getDoctors(applied),
  });

  const handleSearch = () => {
    setApplied({ specialty: specialty || undefined, city: city || undefined });
  };

  const handleReset = () => {
    setSpecialty('');
    setCity('');
    setApplied({});
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b shadow-sm py-6 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Trouver un médecin</h1>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 flex-1">
              <SlidersHorizontal size={18} className="text-gray-400 shrink-0" />
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#00C896]"
              >
                <option value="">Toutes spécialités</option>
                {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2 flex-1">
              <Search size={18} className="text-gray-400 shrink-0" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#00C896]"
              >
                <option value="">Toutes les villes</option>
                {cities.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button
              onClick={handleSearch}
              className="bg-[#00C896] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#00b085] transition-colors"
            >
              Rechercher
            </button>
            {(applied.specialty || applied.city) && (
              <button onClick={handleReset} className="text-gray-500 underline text-sm px-2">
                Réinitialiser
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="text-center py-20 text-gray-400">Chargement des médecins...</div>
        ) : doctors.length === 0 ? (
          <div className="text-center py-20 text-gray-400">Aucun médecin trouvé pour ces critères.</div>
        ) : (
          <>
            <p className="text-gray-500 text-sm mb-5">{doctors.length} médecin{doctors.length > 1 ? 's' : ''} disponible{doctors.length > 1 ? 's' : ''}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
