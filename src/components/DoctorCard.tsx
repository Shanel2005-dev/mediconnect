import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, ChevronRight } from 'lucide-react';
import type { Doctor } from '../types';

interface Props {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:-translate-y-1 group">
      {/* Top color strip */}
      <div className="h-1.5 w-full" style={{ backgroundColor: '#00C896' }} />

      <div className="p-5">
        {/* Avatar + name */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative shrink-0">
            <img
              src={doctor.photo}
              alt={doctor.name}
              className="w-16 h-16 rounded-2xl object-cover"
              style={{ border: '2px solid #00C896' }}
            />
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-white" title="Disponible" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 text-base truncate">{doctor.name}</h3>
            <span
              className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mt-1"
              style={{ backgroundColor: '#e8faf5', color: '#00C896' }}
            >
              {doctor.specialty}
            </span>
            <div className="flex items-center gap-1 mt-1.5">
              <MapPin size={12} className="text-gray-400 shrink-0" />
              <span className="text-gray-500 text-xs">{doctor.city}</span>
              <span className="text-gray-300 mx-1">·</span>
              <Clock size={12} className="text-gray-400 shrink-0" />
              <span className="text-gray-500 text-xs">{doctor.experience} ans</span>
            </div>
          </div>
        </div>

        {/* Rating + price */}
        <div className="flex items-center justify-between py-3 border-y border-gray-50">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                className={i < Math.floor(doctor.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
              />
            ))}
            <span className="text-sm font-semibold text-gray-700 ml-1">{doctor.rating}</span>
            <span className="text-xs text-gray-400">({doctor.reviewCount})</span>
          </div>
          <div className="text-right">
            <span className="text-base font-bold" style={{ color: '#00C896' }}>
              {doctor.price.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400 ml-1">FCFA</span>
          </div>
        </div>

        {/* Languages */}
        <div className="mt-3 flex flex-wrap gap-1 mb-4">
          {doctor.languages.slice(0, 3).map((lang) => (
            <span key={lang} className="text-xs bg-gray-50 text-gray-500 px-2 py-0.5 rounded-md border border-gray-100">
              {lang}
            </span>
          ))}
        </div>

        {/* CTA */}
        <Link
          to={`/doctors/${doctor.id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all group-hover:shadow-md"
          style={{ backgroundColor: '#00C896' }}
        >
          Voir le profil <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}
