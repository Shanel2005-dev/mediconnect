import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Globe, Share2, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#00C896' }}>
              <Heart size={18} className="text-white" fill="white" />
            </div>
            <div>
              <span className="text-white font-extrabold text-[17px]">Medi</span>
              <span className="font-extrabold text-[17px]" style={{ color: '#00C896' }}>Connect</span>
              <span className="text-gray-500 text-xs ml-1">BJ</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-5">
            La plateforme de prise de rendez-vous médicaux de référence au Bénin. Santé accessible, partout, tout le temps.
          </p>
          <div className="flex gap-3">
            {[Globe, Share2, MessageCircle].map((Icon, i) => (
              <button key={i} className="w-9 h-9 rounded-xl bg-gray-800 hover:bg-[#00C896] flex items-center justify-center transition-colors group">
                <Icon size={16} className="text-gray-400 group-hover:text-white transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Services</h4>
          <ul className="space-y-3 text-sm">
            {[
              { to: '/doctors', label: 'Trouver un médecin' },
              { to: '/doctors', label: 'Téléconsultation' },
              { to: '/dashboard', label: 'Mon espace patient' },
              { to: '/register', label: 'Espace médecin' },
            ].map(({ to, label }) => (
              <li key={label}>
                <Link to={to} className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all">
                  <span className="w-1 h-1 rounded-full inline-block" style={{ backgroundColor: '#00C896' }} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Spécialités */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Spécialités</h4>
          <ul className="space-y-3 text-sm">
            {['Médecine générale', 'Pédiatrie', 'Cardiologie', 'Gynécologie', 'Dermatologie'].map((s) => (
              <li key={s}>
                <Link to="/doctors" className="hover:text-white transition-colors inline-flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full inline-block" style={{ backgroundColor: '#00C896' }} />
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="shrink-0 mt-0.5" style={{ color: '#00C896' }} />
              <span>Avenue Jean-Paul II,<br />Cotonou, Bénin</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} style={{ color: '#00C896' }} />
              <span>+229 21 30 00 00</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} style={{ color: '#00C896' }} />
              <span>contact@mediconnect.bj</span>
            </li>
          </ul>

          <div className="mt-6 p-3 rounded-xl border border-gray-700 bg-gray-800/50">
            <p className="text-xs text-gray-500 mb-1">Urgences médicales</p>
            <p className="text-white font-bold text-lg tracking-wide">📞 15</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>© 2026 MediConnect BJ. Tous droits réservés.</p>
          <div className="flex gap-5">
            {['Politique de confidentialité', 'CGU', 'Mentions légales'].map((t) => (
              <a key={t} href="#" className="hover:text-white transition-colors">{t}</a>
            ))}
          </div>
          <p className="flex items-center gap-1">
            Fait avec <Heart size={11} fill="#00C896" className="text-[#00C896]" /> au Bénin
          </p>
        </div>
      </div>
    </footer>
  );
}
