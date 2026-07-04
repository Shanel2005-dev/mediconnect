import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, LogOut, LayoutDashboard, Stethoscope, Home } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';

const navLinks = [
  { to: '/', label: 'Accueil', icon: Home },
  { to: '/doctors', label: 'Médecins', icon: Stethoscope },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/login'); };
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-[68px] items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#00C896' }}>
              <Heart size={20} className="text-white" fill="white" />
            </div>
            <div className="leading-tight">
              <span className="text-[17px] font-extrabold text-gray-900">Medi</span>
              <span className="text-[17px] font-extrabold" style={{ color: '#00C896' }}>Connect</span>
              <span className="text-xs font-semibold text-gray-400 ml-1">BJ</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  isActive(to)
                    ? 'text-[#00C896] bg-[#00C896]/8'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {label}
                {isActive(to) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full" style={{ backgroundColor: '#00C896' }} />
                )}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all"
                >
                  <LayoutDashboard size={16} />
                  Mon espace
                </Link>
                <div className="flex items-center gap-2 pl-3 border-l border-gray-100">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: '#00C896' }}>
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{user?.name?.split(' ')[0]}</span>
                  <button onClick={handleLogout} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all ml-1">
                    <LogOut size={16} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-50 transition-all">
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-semibold text-white px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all"
                  style={{ backgroundColor: '#00C896' }}
                >
                  S'inscrire
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2 rounded-lg hover:bg-gray-50 text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                isActive(to) ? 'text-[#00C896] bg-[#00C896]/8' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon size={18} /> {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100 mt-2">
            {isAuthenticated ? (
              <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-red-500 text-sm font-semibold">
                <LogOut size={18} /> Déconnexion
              </button>
            ) : (
              <Link to="/register" onClick={() => setMenuOpen(false)}
                className="block text-center text-white font-bold py-3 rounded-xl mt-1" style={{ backgroundColor: '#00C896' }}>
                S'inscrire gratuitement
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
