import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Mail, Lock, User, Phone } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const registerSchema = z.object({
  name: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(8, 'Téléphone requis'),
  password: z.string().min(6, 'Minimum 6 caractères'),
  confirmPassword: z.string(),
  role: z.enum(['patient', 'doctor']),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'patient' },
  });

  const onSubmit = (data: RegisterForm) => {
    login({ id: '2', name: data.name, email: data.email, phone: data.phone, role: data.role });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="text-[#00C896]" size={36} fill="#00C896" />
            <span className="text-2xl font-bold text-gray-800">MediConnect <span className="text-[#00C896]">BJ</span></span>
          </div>
          <h1 className="text-xl font-bold text-gray-700">Créer votre compte</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {['patient', 'doctor'].map((role) => (
                <label key={role} className="relative">
                  <input {...register('role')} type="radio" value={role} className="sr-only peer" />
                  <div className="border-2 rounded-xl py-3 text-center cursor-pointer peer-checked:border-[#00C896] peer-checked:bg-green-50 peer-checked:text-[#00C896] font-medium text-sm text-gray-600 hover:border-gray-300 transition-colors">
                    {role === 'patient' ? '🏥 Patient' : '👨‍⚕️ Médecin'}
                  </div>
                </label>
              ))}
            </div>

            {[
              { field: 'name', label: 'Nom complet', icon: <User size={16} />, placeholder: 'Jean Dupont', type: 'text' },
              { field: 'email', label: 'Email', icon: <Mail size={16} />, placeholder: 'vous@email.com', type: 'email' },
              { field: 'phone', label: 'Téléphone', icon: <Phone size={16} />, placeholder: '+229 97 XX XX XX', type: 'tel' },
              { field: 'password', label: 'Mot de passe', icon: <Lock size={16} />, placeholder: '••••••••', type: 'password' },
              { field: 'confirmPassword', label: 'Confirmer le mot de passe', icon: <Lock size={16} />, placeholder: '••••••••', type: 'password' },
            ].map(({ field, label, icon, placeholder, type }) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
                  <input
                    {...register(field as keyof RegisterForm)}
                    type={type}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00C896]"
                  />
                </div>
                {errors[field as keyof RegisterForm] && (
                  <p className="text-red-500 text-xs mt-1">{errors[field as keyof RegisterForm]?.message}</p>
                )}
              </div>
            ))}

            <button
              type="submit"
              className="w-full bg-[#00C896] text-white py-3 rounded-xl font-bold hover:bg-[#00b085] transition-colors mt-2"
            >
              Créer mon compte
            </button>
          </form>

          <p className="mt-6 text-center text-gray-500 text-sm">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-[#00C896] font-medium hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
