import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Shield, Clock, Video, ChevronRight, Star, Users, MapPin, CalendarCheck, ArrowRight } from 'lucide-react';
import { getDoctors } from '../api/doctors';
import DoctorCard from '../components/DoctorCard';
import { specialties, cities } from '../data/mock';
import { Link } from 'react-router-dom';

const stats = [
  { value: '500+', label: 'Médecins', icon: Users },
  { value: '4.8★', label: 'Note moyenne', icon: Star },
  { value: '6', label: 'Villes', icon: MapPin },
  { value: '24/7', label: 'Disponible', icon: CalendarCheck },
];

const steps = [
  { n: '1', title: 'Choisissez une spécialité', desc: 'Sélectionnez parmi 10+ spécialités médicales disponibles.' },
  { n: '2', title: 'Trouvez votre médecin', desc: 'Comparez les profils, avis et disponibilités en temps réel.' },
  { n: '3', title: 'Confirmez votre RDV', desc: 'Réservez en ligne. Confirmation immédiate par SMS.' },
];

export default function HomePage() {
  const [searchSpecialty, setSearchSpecialty] = useState('');
  const [searchCity, setSearchCity] = useState('');
  const [applied, setApplied] = useState<{ specialty?: string; city?: string }>({});

  const { data: doctors = [], isLoading } = useQuery({
    queryKey: ['doctors', applied],
    queryFn: () => getDoctors(applied),
  });

  const handleSearch = () => {
    setApplied({ specialty: searchSpecialty || undefined, city: searchCity || undefined });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden text-white py-24 px-4" style={{ background: 'linear-gradient(135deg, #00C896 0%, #00966e 55%, #006b4f 100%)' }}>
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 -translate-y-1/2 translate-x-1/3" style={{ backgroundColor: 'white' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 translate-y-1/2 -translate-x-1/3" style={{ backgroundColor: 'white' }} />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full opacity-5" style={{ backgroundColor: 'white' }} />

        <div className="relative max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold mb-6">
            🇧🇯 Plateforme médicale #1 au Bénin
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 tracking-tight">
            Consultez les meilleurs<br />
            <span className="text-white/90">médecins du Bénin</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto">
            Prenez rendez-vous en ligne 24h/24 avec des médecins certifiés partout au Bénin.
          </p>

          {/* Search bar */}
          <div className="bg-white rounded-2xl shadow-2xl p-3 flex flex-col md:flex-row gap-3 max-w-2xl mx-auto">
            <select
              value={searchSpecialty}
              onChange={(e) => setSearchSpecialty(e.target.value)}
              className="flex-1 rounded-xl px-4 py-3 text-gray-700 text-sm font-medium focus:outline-none border border-gray-100 bg-gray-50"
            >
              <option value="">🩺 Toutes les spécialités</option>
              {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="flex-1 rounded-xl px-4 py-3 text-gray-700 text-sm font-medium focus:outline-none border border-gray-100 bg-gray-50"
            >
              <option value="">📍 Toutes les villes</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 text-white font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all whitespace-nowrap"
              style={{ backgroundColor: '#00C896' }}
            >
              <Search size={18} />
              Rechercher
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-4 mt-7 text-sm text-white/80">
            {['✓ Médecins vérifiés', '✓ Gratuit pour les patients', '✓ Confirmation immédiate'].map((t) => (
              <span key={t} className="font-medium">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-gray-100">
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex flex-col items-center py-2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: '#e8faf5' }}>
                <Icon size={18} style={{ color: '#00C896' }} />
              </div>
              <span className="text-xl font-extrabold text-gray-900">{value}</span>
              <span className="text-xs text-gray-500 font-medium">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full" style={{ backgroundColor: '#e8faf5', color: '#00C896' }}>Simple & rapide</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-3">Comment ça fonctionne ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            {steps.map(({ n, title, desc }) => (
              <div key={n} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 relative">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-black mb-5 shadow-lg"
                  style={{ backgroundColor: '#00C896' }}
                >
                  {n}
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Shield, color: '#00C896', bg: '#e8faf5',
              title: 'Médecins certifiés',
              desc: 'Tous vérifiés et enregistrés à l\'Ordre des Médecins du Bénin.',
            },
            {
              icon: Clock, color: '#3B82F6', bg: '#eff6ff',
              title: 'RDV en 60 secondes',
              desc: 'Prenez rendez-vous 24h/24, 7j/7. Confirmation immédiate par SMS.',
            },
            {
              icon: Video, color: '#8B5CF6', bg: '#f5f3ff',
              title: 'Téléconsultation',
              desc: 'Consultez depuis chez vous par vidéo pour les cas non urgents.',
            },
          ].map(({ icon: Icon, color, bg, title, desc }) => (
            <div key={title} className="flex items-start gap-4 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
                <Icon size={22} style={{ color }} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DOCTORS GRID ── */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full" style={{ backgroundColor: '#e8faf5', color: '#00C896' }}>
                {applied.specialty || applied.city ? 'Résultats' : 'Équipe médicale'}
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900 mt-2">
                {applied.specialty || applied.city
                  ? `${doctors.length} médecin${doctors.length !== 1 ? 's' : ''} trouvé${doctors.length !== 1 ? 's' : ''}`
                  : 'Médecins disponibles'}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              {(applied.specialty || applied.city) && (
                <button
                  onClick={() => { setApplied({}); setSearchSpecialty(''); setSearchCity(''); }}
                  className="text-sm text-gray-400 hover:text-gray-700 underline transition-colors"
                >
                  Effacer filtres
                </button>
              )}
              <Link
                to="/doctors"
                className="hidden md:flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all"
                style={{ color: '#00C896' }}
              >
                Voir tous <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gray-100" />
                    <div className="flex-1 space-y-2 pt-1">
                      <div className="h-4 bg-gray-100 rounded-lg w-3/4" />
                      <div className="h-3 bg-gray-100 rounded-lg w-1/2" />
                    </div>
                  </div>
                  <div className="h-px bg-gray-100 my-4" />
                  <div className="h-3 bg-gray-100 rounded-lg w-full" />
                  <div className="h-9 bg-gray-100 rounded-xl mt-4" />
                </div>
              ))}
            </div>
          ) : doctors.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-gray-700 font-semibold text-lg">Aucun médecin trouvé</p>
              <p className="text-gray-400 text-sm mt-1 mb-5">Essayez d'autres critères de recherche</p>
              <button
                onClick={() => { setApplied({}); setSearchSpecialty(''); setSearchCity(''); }}
                className="px-6 py-2.5 rounded-xl text-white font-bold text-sm"
                style={{ backgroundColor: '#00C896' }}
              >
                Voir tous les médecins
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.slice(0, 6).map((doc) => <DoctorCard key={doc.id} doctor={doc} />)}
            </div>
          )}

          {doctors.length > 6 && (
            <div className="text-center mt-8">
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white shadow-md hover:shadow-lg transition-all"
                style={{ backgroundColor: '#00C896' }}
              >
                Voir tous les {doctors.length} médecins <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 px-4" style={{ background: 'linear-gradient(135deg, #00C896 0%, #006b4f 100%)' }}>
        <div className="max-w-3xl mx-auto text-center text-white">
          <div className="text-4xl mb-5">👨‍⚕️</div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Vous êtes médecin ?</h2>
          <p className="text-lg text-white/80 mb-8 max-w-md mx-auto">
            Rejoignez plus de 500 médecins sur MediConnect BJ et développez votre pratique en ligne.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 bg-white font-bold px-8 py-3.5 rounded-xl hover:bg-gray-50 transition-all shadow-lg text-sm"
              style={{ color: '#00C896' }}
            >
              Rejoindre la plateforme <ChevronRight size={18} />
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-all text-sm"
            >
              Découvrir les médecins
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
