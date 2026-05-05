/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  LayoutDashboard, 
  FileText, 
  Settings, 
  LogOut, 
  ChevronRight, 
  AlertCircle, 
  AlertTriangle,
  User, 
  Lock, 
  Eye, 
  EyeOff,
  Quote,
  Loader2,
  Users,
  CheckCircle2,
  Clock,
  Calendar,
  Scale,
  ShieldCheck,
  XCircle,
  X,
  Search,
  Plus,
  Phone,
  Mail,
  MapPin,
  Info,
  Building2,
  HeartPulse,
  Gavel,
  Briefcase,
  Menu,
  ArrowRight,
  FileEdit,
  PenLine,
  Check,
  HelpCircle,
  Key,
  Trash2,
  FileCheck,
  MessageSquare,
  FileSignature,
  Edit
} from 'lucide-react';

// --- Types ---
type UserRole = 'admin' | 'student';

interface AcademicStats {
  careerProgress: number; // Percentage
  complementaryCredits: number; // Count
}

interface AddressData {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

interface UserData {
  id: string;
  name: string;
  role: UserRole;
  controlNumber?: string;
  academicStats?: AcademicStats;
  address?: AddressData;
  gender?: string;
  profilePicture?: string;
  phone?: string;
  email?: string;
  birthDate?: string;
  semester?: string;
  career?: string;
  nss?: string;
}

interface Dependency {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  location: string;
  vacancies: number;
  maxVacancies: number;
  status: 'Alta Disponibilidad' | 'Lugares Limitados' | 'Disponible' | 'Últimos Lugares' | 'Pocos Lugares' | 'Disponibilidad Media';
  image: string;
  objective?: string;
  activities?: string[];
  contact?: {
    titular: string;
    phone: string;
    email: string;
    schedule: string;
    address: string;
  };
}

// --- Mock Data ---
const MOCK_USERS = {
  admin: { 
    id: '1', 
    name: 'Administrador VinculaTEC', 
    role: 'admin' as const,
    profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150'
  },
  student1: { 
    id: '2', 
    name: 'Carlos Mendoza', 
    role: 'student' as const, 
    controlNumber: '21530321', 
    academicStats: {
      careerProgress: 65, // Below 70%
      complementaryCredits: 3 // Below 5
    },
    address: {
      street: 'Calle Majahua',
      neighborhood: 'Prado Norte',
      city: 'Cancún',
      state: 'Quintana Roo',
      zipCode: '77539'
    },
    gender: 'Masculino',
    profilePicture: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150',
    phone: '(998) 123-4567',
    email: '21530321@cancun.tecnm.mx',
    birthDate: '2000-05-15',
    semester: '8vo Semestre',
    career: 'Ingeniería en Sistemas Computacionales',
    nss: '12345678901'
  },
  student2: { 
    id: '3', 
    name: 'Ana Sofía López', 
    role: 'student' as const, 
    controlNumber: '19530001', 
    academicStats: {
      careerProgress: 85, // Meets requirements
      complementaryCredits: 6 // Meets requirements
    },
    address: {
      street: 'Av. Las Américas, Mz 14, Lote 3',
      neighborhood: 'Residencial Las Américas',
      city: 'Cancún',
      state: 'Quintana Roo',
      zipCode: '77500'
    },
    gender: 'Femenino',
    profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    phone: '(998) 987-6543',
    email: '19530001@cancun.tecnm.mx',
    birthDate: '1999-10-22',
    semester: '9no Semestre',
    career: 'Arquitectura',
    nss: '98765432109'
  }
};

const DEPENDENCIES: Dependency[] = [
  {
    id: '1',
    name: 'Secretaría de Educación',
    category: 'Gobierno / Ayuntamiento',
    subCategory: 'Educación y Cultura',
    location: 'Centro Histórico',
    vacancies: 12,
    maxVacancies: 15,
    status: 'Alta Disponibilidad',
    image: 'https://images.unsplash.com/photo-1523050335392-93851179ae22?auto=format&fit=crop&q=80&w=200',
    objective: 'Apoyar en la gestión de programas educativos y alfabetización en zonas vulnerables del municipio, promoviendo el desarrollo integral de los estudiantes.',
    activities: [
      'Captura y análisis de datos de aprovechamiento escolar.',
      'Apoyo logístico en eventos culturales y ferias de ciencias.',
      'Atención a padres de familia en ventanilla de servicios.',
      'Elaboración de material didáctico digital.'
    ],
    contact: {
      titular: 'Lic. María Fernanda López',
      phone: '(998) 123-4567 ext. 102',
      email: 'vinculacion@seducacion.gob.mx',
      schedule: 'Lunes a Viernes, 09:00 AM - 01:00 PM',
      address: 'Av. Tulum Sur, Mz 5, Lote 2, Centro Histórico, 77500 Cancún, Q.R.'
    }
  },
  {
    id: '2',
    name: 'Hospital General de Cancún',
    category: 'Salud / Hospitales',
    subCategory: 'Atención Médica y Social',
    location: 'Región 251',
    vacancies: 5,
    maxVacancies: 10,
    status: 'Disponibilidad Media',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=200',
    objective: 'Brindar apoyo en las áreas administrativas y de atención al paciente, facilitando los procesos de ingreso y gestión de expedientes.',
    activities: [
      'Organización de expedientes clínicos.',
      'Apoyo en la recepción de pacientes.',
      'Gestión de citas y turnos.',
      'Auxilio en campañas de salud comunitaria.'
    ],
    contact: {
      titular: 'Dr. Roberto Méndez',
      phone: '(998) 765-4321',
      email: 'rrhh@hospitalgeneral.qroo.gob.mx',
      schedule: 'Lunes a Viernes, 08:00 AM - 02:00 PM',
      address: 'Av. Arco Norte, Mz 10, Lote 1, Región 251, 77539 Cancún, Q.R.'
    }
  },
  {
    id: '3',
    name: 'Fiscalía General del Estado',
    category: 'Justicia / Fiscalías',
    subCategory: 'Jurídico y Administrativo',
    location: 'Zona Industrial',
    vacancies: 8,
    maxVacancies: 20,
    status: 'Alta Disponibilidad',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=200',
    objective: 'Colaborar en las áreas jurídicas para el seguimiento de expedientes y apoyo en la digitalización de documentos oficiales.',
    activities: [
      'Digitalización de carpetas de investigación.',
      'Apoyo en la redacción de oficios administrativos.',
      'Organización de archivo jurídico.',
      'Asistencia en la atención ciudadana.'
    ],
    contact: {
      titular: 'Lic. Alejandro Ruiz',
      phone: '(998) 999-8888',
      email: 'servicio.social@fge.qroo.gob.mx',
      schedule: 'Lunes a Viernes, 09:00 AM - 03:00 PM',
      address: 'Av. Xcaret, Mz 2, Lote 3, Supermanzana 21, 77500 Cancún, Q.R.'
    }
  }
];

const REQUIREMENTS = {
  minProgress: 70,
  minCredits: 5
};

export default function App() {
  const [user, setUser] = useState<UserData | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showRequirements, setShowRequirements] = useState(false);
  const [tempUser, setTempUser] = useState<UserData | null>(null);

  const handleLogin = (userData: UserData) => {
    setTempUser(userData);
    setIsVerifying(true);
  };

  const handleVerificationComplete = (success: boolean) => {
    setIsVerifying(false);
    if (success) {
      setUser(tempUser);
    } else {
      setShowRequirements(true);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setTempUser(null);
  };

  return (
    <div className="selection:bg-indigo-100 selection:text-indigo-900">
      <AnimatePresence mode="wait">
        {!user && !isVerifying && !showRequirements && (
          <LoginPage onLogin={handleLogin} />
        )}
        
        {isVerifying && tempUser && (
          <VerificationModal 
            user={tempUser} 
            onComplete={handleVerificationComplete} 
          />
        )}

        {showRequirements && tempUser && (
          <RequirementsModal 
            user={tempUser} 
            onClose={() => setShowRequirements(false)} 
          />
        )}

        {user && !isVerifying && (
          <Dashboard user={user} onLogout={handleLogout} onUpdateProfile={setUser} />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Verification Modal ---
function VerificationModal({ user, onComplete }: { user: UserData, onComplete: (success: boolean) => void }) {
  const [step, setStep] = useState(0);
  const steps = [
    "Verificando identidad",
    "Evaluando avance académico",
    "Revisando créditos complementarios",
    "Buscando vacantes"
  ];

  const meetsRequirements = user.role === 'admin' || (
    (user.academicStats?.careerProgress ?? 0) >= REQUIREMENTS.minProgress &&
    (user.academicStats?.complementaryCredits ?? 0) >= REQUIREMENTS.minCredits
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(timer);
        setTimeout(() => onComplete(meetsRequirements), 800);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e3a5f]/20 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[2.5rem] shadow-2xl p-10 max-w-sm w-full text-center"
      >
        <div className="relative w-20 h-20 mx-auto mb-8">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="40" cy="40" r="36"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              className="text-neutral-100"
            />
            <motion.circle
              cx="40" cy="40" r="36"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={226}
              initial={{ strokeDashoffset: 226 }}
              animate={{ strokeDashoffset: 226 - (226 * (step + 1)) / steps.length }}
              className="text-[#1e3a5f]"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-neutral-900 mb-2">¡Hola de nuevo!</h3>
        <p className="text-neutral-400 text-sm mb-8">Estamos preparando tu acceso...</p>

        <div className="space-y-4 text-left max-w-[240px] mx-auto">
          {steps.map((s, i) => {
            const isDone = i < step;
            const isCurrent = i === step;
            // Show failure if requirements not met, starting from step 1
            const isFailed = !meetsRequirements && user.role !== 'admin' && i > 0 && i <= step;

            return (
              <div key={s} className={`flex items-center gap-3 transition-opacity ${i > step ? 'opacity-30' : 'opacity-100'}`}>
                {isDone ? (
                  isFailed ? (
                    <XCircle className="w-5 h-5 text-red-500" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  )
                ) : isCurrent ? (
                  isFailed ? (
                    <XCircle className="w-5 h-5 text-red-500" />
                  ) : (
                    <Loader2 className="w-5 h-5 text-[#1e3a5f] animate-spin" />
                  )
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-neutral-200" />
                )}
                <span className={`text-sm font-bold ${isCurrent ? 'text-neutral-900' : isFailed ? 'text-red-500' : 'text-neutral-400'}`}>
                  {s}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

// --- Requirements Modal ---
function RequirementsModal({ user, onClose }: { user: UserData, onClose: () => void }) {
  const stats = user.academicStats!;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e3a5f]/40 backdrop-blur-md p-4">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white rounded-[2.5rem] shadow-2xl max-w-md w-full overflow-hidden relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-neutral-400 hover:text-neutral-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-10 text-center">
          <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-orange-100">
            <AlertCircle className="w-8 h-8 text-orange-500" />
          </div>

          <h3 className="text-2xl font-bold text-neutral-900 mb-2">Requisitos incompletos</h3>
          <p className="text-neutral-500 text-sm leading-relaxed mb-8">
            Hola <span className="font-bold text-neutral-800">{user.name.split(' ')[0]}</span>, para iniciar tu Servicio Social necesitas cumplir con los siguientes requisitos:
          </p>

          <div className="bg-neutral-50 rounded-3xl p-6 space-y-6 text-left border border-neutral-100">
            {/* Career Progress */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                <div className="flex items-center gap-2 text-neutral-600">
                  <XCircle size={14} className="text-orange-500" />
                  <span>Avance de Carrera</span>
                </div>
                <span className="text-orange-600">{stats.careerProgress}% <span className="text-neutral-400">/ {REQUIREMENTS.minProgress}% min</span></span>
              </div>
              <div className="h-2.5 bg-neutral-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${stats.careerProgress}%` }}
                  className="h-full bg-orange-500 rounded-full"
                />
              </div>
            </div>

            {/* Credits */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                <div className="flex items-center gap-2 text-neutral-600">
                  <XCircle size={14} className="text-orange-500" />
                  <span>Créditos Complementarios</span>
                </div>
                <span className="text-orange-600">{stats.complementaryCredits} <span className="text-neutral-400">/ {REQUIREMENTS.minCredits} min</span></span>
              </div>
              <div className="h-2.5 bg-neutral-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(stats.complementaryCredits / REQUIREMENTS.minCredits) * 100}%` }}
                  className="h-full bg-orange-500 rounded-full"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full mt-8 py-4 bg-white border-2 border-neutral-100 hover:border-[#1e3a5f] text-[#1e3a5f] font-bold rounded-2xl transition-all active:scale-95"
          >
            Entendido, regresar
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// --- Login Component ---
function LoginPage({ onLogin }: { onLogin: (u: UserData) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    setIsLoggingIn(true);
    
    // Simulate initial check
    setTimeout(() => {
      const user = Object.values(MOCK_USERS).find(
        u => (u.role === 'student' && u.controlNumber === username) ||
             (u.role === 'admin' && username === 'admin')
      );

      if (user) {
        onLogin(user);
      } else {
        setError('Usuario no encontrado. Verifica tus datos.');
        setIsLoggingIn(false);
      }
    }, 800);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col lg:flex-row bg-white font-sans overflow-hidden"
    >
      {/* Left Side: Branding & Visual */}
      <div className="hidden lg:flex w-[55%] relative overflow-hidden p-8">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Office Background"
            className="w-full h-full object-cover rounded-[3rem]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/80 via-transparent to-transparent rounded-[3rem]"></div>
        </motion.div>

        {/* Abstract Background Elements */}
        <div className="absolute top-12 left-12 z-10">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="bg-white p-2.5 rounded-xl shadow-lg">
              <GraduationCap className="text-[#1e3a5f] w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white leading-none">VinculaTEC</h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mt-1">Portal de Alumnos</p>
            </div>
          </motion.div>
        </div>

        {/* Quote Card */}
        <div className="absolute bottom-16 left-16 right-16 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/10 backdrop-blur-2xl border border-white/20 p-12 rounded-[2.5rem] text-white shadow-2xl"
          >
            <Quote className="w-12 h-12 text-white/30 mb-6" />
            <p className="text-2xl font-medium leading-relaxed mb-8 italic tracking-tight">
              "El servicio social no es solo un requisito, es tu primera huella profesional en el mundo real."
            </p>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                <GraduationCap size={24} className="text-white" />
              </div>
              <div>
                <h4 className="font-bold text-base">Departamento de Vinculación</h4>
                <p className="text-sm text-white/60">Instituto Tecnológico</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-[45%] flex flex-col justify-between p-8 lg:p-16 xl:p-24 relative z-10 bg-[#f8fafc] lg:bg-white">
        <div className="max-w-md mx-auto lg:mx-0 w-full">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-12">
            <div className="bg-[#1e3a5f] p-2.5 rounded-xl shadow-lg shadow-blue-900/20">
              <GraduationCap className="text-white w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#1e3a5f] leading-none">VinculaTEC</h1>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 mt-1">Portal de Alumnos</p>
            </div>
          </div>

          {/* Welcome Text */}
          <div className="mb-10">
            <h2 className="text-4xl font-extrabold text-neutral-900 mb-3 tracking-tight">¡Bienvenido!</h2>
            <p className="text-neutral-500 leading-relaxed text-lg">
              Ingresa tus datos para acceder a tu panel de vinculación profesional.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 overflow-hidden"
                >
                  <AlertCircle size={16} />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-2 uppercase tracking-widest">
                Número de Control / Usuario
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400 group-focus-within:text-[#1e3a5f] transition-colors">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ej. 19530001 o admin"
                  disabled={isLoggingIn}
                  className="w-full pl-11 pr-4 py-4 bg-neutral-50 border border-neutral-200 rounded-2xl focus:ring-4 focus:ring-[#1e3a5f]/5 focus:border-[#1e3a5f] outline-none transition-all text-neutral-800 placeholder:text-neutral-300 disabled:opacity-50 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-600 mb-2 uppercase tracking-widest">
                Contraseña (Cualquier valor)
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400 group-focus-within:text-[#1e3a5f] transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={isLoggingIn}
                  className="w-full pl-11 pr-12 py-4 bg-neutral-50 border border-neutral-200 rounded-2xl focus:ring-4 focus:ring-[#1e3a5f]/5 focus:border-[#1e3a5f] outline-none transition-all text-neutral-800 placeholder:text-neutral-300 disabled:opacity-50 font-medium"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="peer appearance-none w-6 h-6 border-2 border-neutral-200 rounded-lg checked:bg-[#1e3a5f] checked:border-[#1e3a5f] transition-all cursor-pointer"
                  />
                  <Check className="absolute w-4 h-4 text-white opacity-0 peer-checked:opacity-100 left-1 transition-opacity pointer-events-none" />
                </div>
                <span className="text-sm font-bold text-neutral-500 group-hover:text-neutral-700 transition-colors">Recordar usuario</span>
              </label>
            </div>

            <button 
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#1e3a5f] hover:bg-[#162a45] text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-900/20 transition-all transform active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-70 h-14"
            >
              {isLoggingIn ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Iniciar Sesión</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Support Link */}
          <div className="mt-10 text-center lg:text-left">
            <p className="text-sm text-neutral-400 font-medium">
              ¿Problemas para ingresar? <br className="lg:hidden" />
              <button 
                type="button"
                onClick={() => setShowSupportModal(true)}
                className="text-[#1e3a5f] font-bold hover:underline ml-1 decoration-2 underline-offset-4"
              >
                Ver opciones de ayuda
              </button>
            </p>
          </div>
        </div>

        <AnimatePresence>
          {showSupportModal && (
            <SupportModal onClose={() => setShowSupportModal(false)} />
          )}
        </AnimatePresence>

        {/* Footer */}
        <div className="mt-12 lg:mt-0">
          <p className="text-[10px] font-bold text-neutral-300 uppercase tracking-[0.3em]">
            © 2026 VINCULATEC • ISO 9001 CERTIFIED PROCESS
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// --- Support Modal Component ---
function SupportModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1e3a5f]/40 backdrop-blur-md p-6">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white rounded-[2.5rem] shadow-2xl max-w-md w-full overflow-hidden"
      >
        <div className="p-10">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
            <HelpCircle className="text-[#1e3a5f] w-8 h-8" />
          </div>
          
          <h3 className="text-2xl font-black text-[#1e3a5f] mb-6 tracking-tight">Centro de Ayuda</h3>
          
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                <GraduationCap className="text-orange-500 w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-neutral-800 text-sm mb-1">¿Cumples requisitos y no puedes entrar?</h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                  Por favor, contacta al departamento de <span className="text-neutral-900 font-bold">División de Estudios Profesionales</span> para verificar tu estatus académico.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <Key className="text-blue-500 w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-neutral-800 text-sm mb-1">¿No recuerdas tu contraseña?</h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                  Debes acudir personalmente al <span className="text-neutral-900 font-bold">Departamento de Sistemas y Computación</span> para solicitar el restablecimiento de tu acceso.
                </p>
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-full mt-10 py-4 bg-[#1e3a5f] hover:bg-[#162a45] text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 transition-all active:scale-95"
          >
            Entendido
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// --- Dashboard Component ---
function Dashboard({ user, onLogout, onUpdateProfile }: { user: UserData, onLogout: () => void, onUpdateProfile: (u: UserData) => void }) {
  const [activeTab, setActiveTab] = useState(user.role === 'admin' ? 'AdminCatalog' : 'Profile');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedDependency, setSelectedDependency] = useState<Dependency | null>(null);

  // Close sidebar on tab change (mobile)
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setIsSidebarOpen(false);
  };

  const handleSelectDependency = (dep: Dependency) => {
    setSelectedDependency(dep);
    setActiveTab('Docs');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#f8fafc] font-sans text-neutral-900 flex flex-col lg:flex-row"
    >
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-neutral-100 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-[#1e3a5f] p-1.5 rounded-lg">
            <GraduationCap className="text-white w-5 h-5" />
          </div>
          <h1 className="text-lg font-black tracking-tight text-[#1e3a5f]">VinculaTEC</h1>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-neutral-500 hover:bg-neutral-50 rounded-xl transition-colors"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Overlay (Mobile) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-50 h-screen bg-white border-r border-neutral-100 p-8 flex flex-col transition-transform duration-300 w-80
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo (Desktop) */}
        <div className="hidden lg:flex items-center gap-3 mb-12">
          <div className="bg-[#1e3a5f] p-2.5 rounded-xl shadow-lg shadow-blue-900/10">
            <GraduationCap className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1e3a5f] leading-none">VinculaTEC</h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 mt-1">Portal Alumno</p>
          </div>
        </div>

        <div className="flex-1 space-y-10">
          <div>
            <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em] mb-6">Menú Principal</h3>
            <nav className="space-y-3">
              {user.role === 'admin' ? (
                <>
                  <NavItem 
                    icon={<Building2 size={20} />} 
                    label="Gestión de Catálogo" 
                    active={activeTab === 'AdminCatalog'} 
                    onClick={() => handleTabChange('AdminCatalog')}
                  />
                  <NavItem 
                    icon={<FileCheck size={20} />} 
                    label="Revisión de Expedientes" 
                    active={activeTab === 'AdminReviews'} 
                    onClick={() => handleTabChange('AdminReviews')}
                  />
                </>
              ) : (
                <>
                  <NavItem 
                    icon={<User size={20} />} 
                    label="Mi Perfil" 
                    active={activeTab === 'Profile'} 
                    onClick={() => handleTabChange('Profile')}
                  />
                  <NavItem 
                    icon={<Building2 size={20} />} 
                    label="Catálogo de Plazas" 
                    active={activeTab === 'Catalog'} 
                    onClick={() => handleTabChange('Catalog')}
                  />
                  <NavItem 
                    icon={<FileEdit size={20} />} 
                    label="Mis Documentos" 
                    active={activeTab === 'Docs'} 
                    locked={!selectedDependency}
                    onClick={() => handleTabChange('Docs')}
                  />
                </>
              )}
            </nav>
          </div>
        </div>

        {/* User Profile Bottom */}
        <div className="pt-8 border-t border-neutral-50 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 font-bold text-sm border border-neutral-200">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-neutral-800">{user.name}</span>
              <span className="text-[11px] text-neutral-400 font-bold tracking-tight">{user.controlNumber || 'Admin'}</span>
            </div>
          </div>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 text-rose-600 hover:text-rose-700 transition-colors text-sm font-bold group w-full"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'AdminCatalog' ? (
              <AdminCatalogView />
            ) : activeTab === 'AdminReviews' ? (
              <AdminReviewsView />
            ) : activeTab === 'Profile' ? (
              <ProfileView user={user} onUpdateProfile={onUpdateProfile} />
            ) : activeTab === 'Catalog' ? (
              <CatalogView 
                onSelectDependency={handleSelectDependency}
              />
            ) : activeTab === 'Docs' && selectedDependency ? (
              <DocumentsView />
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-neutral-400">
                <Lock size={48} className="mb-4 opacity-20" />
                <p className="font-bold uppercase tracking-widest text-xs">Sección Bloqueada</p>
                <p className="text-sm mt-2">Primero debes seleccionar una plaza en el catálogo para habilitar tus documentos.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </motion.div>
  );
}

// --- Profile View Component ---
function ProfileView({ user, onUpdateProfile }: { user: UserData, onUpdateProfile?: (u: UserData) => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<UserData>(user);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleSave = () => {
    if (onUpdateProfile) {
      onUpdateProfile(editForm);
    }
    setIsEditing(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setEditForm(prev => ({ ...prev, profilePicture: imageUrl }));
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {!isEditing && (
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-8 flex items-start gap-4">
          <Info className="text-blue-500 w-6 h-6 shrink-0 mt-1" />
          <div>
            <h3 className="text-blue-900 font-bold text-lg mb-1">Verifica tus datos</h3>
            <p className="text-blue-700 text-sm leading-relaxed">
              Antes de comenzar tu trámite o seleccionar una dependencia, por favor verifica que tu información institucional sea correcta. Si encuentras algún error en tu Número de Control o Carrera, acude a Servicios Escolares.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[2rem] border border-neutral-100 shadow-sm p-8 sm:p-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 pb-10 border-b border-neutral-100">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 font-black text-3xl border-4 border-white shadow-lg overflow-hidden">
                {(isEditing ? editForm.profilePicture : user.profilePicture) ? (
                  <img src={isEditing ? editForm.profilePicture : user.profilePicture} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  user.name.split(' ').map(n => n[0]).join('').substring(0, 2)
                )}
              </div>
              {isEditing && (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 rounded-full transition-opacity cursor-pointer"
                >
                  <Edit size={20} className="mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Cambiar</span>
                </button>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
            <div>
              <h2 className="text-3xl font-black text-[#1e3a5f] tracking-tight">{user.name}</h2>
              <p className="text-neutral-400 font-bold uppercase tracking-widest text-xs mt-2">
                {user.role === 'admin' ? 'Administrador' : 'Estudiante Activo'}
              </p>
            </div>
          </div>
          
          {!isEditing && (
            <button 
              onClick={() => {
                setEditForm(user);
                setIsEditing(true);
              }}
              className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors self-start sm:self-auto"
            >
              <Edit size={18} />
              <span>Editar Perfil</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Nombre Completo</label>
            {isEditing ? (
              <input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
            ) : (
              <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.name}</div>
            )}
          </div>
          
          {user.role === 'student' && (
            <>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Número de Control</label>
                <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-500 font-medium">
                  {user.controlNumber}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Carrera</label>
                <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-500 font-medium">
                  {user.career || 'No especificada'}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Semestre Actual</label>
                {isEditing ? (
                  <input type="text" value={editForm.semester || ''} onChange={e => setEditForm({...editForm, semester: e.target.value})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
                ) : (
                  <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.semester || 'No especificado'}</div>
                )}
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Créditos Aprobados</label>
                <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-500 font-medium">
                  {user.academicStats?.careerProgress || 0}%
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Género</label>
            {isEditing ? (
              <select value={editForm.gender || ''} onChange={e => setEditForm({...editForm, gender: e.target.value})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all">
                <option value="">Selecciona uno...</option>
                <option value="Hombre">Hombre</option>
                <option value="Mujer">Mujer</option>
              </select>
            ) : (
              <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.gender || 'No especificado'}</div>
            )}
          </div>
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Fecha de Nacimiento</label>
            {isEditing ? (
              <input type="date" value={editForm.birthDate || ''} onChange={e => setEditForm({...editForm, birthDate: e.target.value})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
            ) : (
              <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.birthDate || 'No especificada'}</div>
            )}
          </div>
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Teléfono</label>
            {isEditing ? (
              <input type="tel" value={editForm.phone || ''} onChange={e => setEditForm({...editForm, phone: e.target.value})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
            ) : (
              <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.phone || 'No especificado'}</div>
            )}
          </div>
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Correo Institucional</label>
            <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-500 font-medium">
              {user.email || 'No especificado'}
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">NSS (Número de Seguridad Social)</label>
            {isEditing ? (
              <input type="text" value={editForm.nss || ''} onChange={e => setEditForm({...editForm, nss: e.target.value})} maxLength={11} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
            ) : (
              <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.nss || 'No especificado'}</div>
            )}
          </div>
          
          <div className="sm:col-span-2 mt-4">
            <h4 className="text-sm font-black text-[#1e3a5f] uppercase tracking-widest border-b border-neutral-100 pb-2 mb-6">Información de Domicilio</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Calle</label>
                {isEditing ? (
                  <input type="text" value={editForm.address?.street || ''} onChange={e => setEditForm({...editForm, address: {...(editForm.address || {street:'', neighborhood:'', zipCode:'', city:'', state:''}), street: e.target.value}})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
                ) : (
                  <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.address?.street || 'No especificada'}</div>
                )}
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Colonia</label>
                {isEditing ? (
                  <input type="text" value={editForm.address?.neighborhood || ''} onChange={e => setEditForm({...editForm, address: {...(editForm.address || {street:'', neighborhood:'', zipCode:'', city:'', state:''}), neighborhood: e.target.value}})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
                ) : (
                  <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.address?.neighborhood || 'No especificada'}</div>
                )}
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Código Postal</label>
                {isEditing ? (
                  <input type="text" value={editForm.address?.zipCode || ''} onChange={e => setEditForm({...editForm, address: {...(editForm.address || {street:'', neighborhood:'', zipCode:'', city:'', state:''}), zipCode: e.target.value}})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
                ) : (
                  <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.address?.zipCode || 'No especificado'}</div>
                )}
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Ciudad</label>
                {isEditing ? (
                  <input type="text" value={editForm.address?.city || ''} onChange={e => setEditForm({...editForm, address: {...(editForm.address || {street:'', neighborhood:'', zipCode:'', city:'', state:''}), city: e.target.value}})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
                ) : (
                  <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.address?.city || 'No especificada'}</div>
                )}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">Estado</label>
                {isEditing ? (
                  <input type="text" value={editForm.address?.state || ''} onChange={e => setEditForm({...editForm, address: {...(editForm.address || {street:'', neighborhood:'', zipCode:'', city:'', state:''}), state: e.target.value}})} className="w-full bg-white px-4 py-3 rounded-xl border border-neutral-200 text-neutral-900 font-medium focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" />
                ) : (
                  <div className="bg-neutral-50 px-4 py-3 rounded-xl border border-neutral-100 text-neutral-700 font-medium">{user.address?.state || 'No especificado'}</div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {isEditing && (
          <div className="mt-10 pt-8 border-t border-neutral-100 flex items-center justify-end gap-4">
            <button 
              onClick={() => setIsEditing(false)}
              className="bg-neutral-100 text-neutral-600 hover:bg-neutral-200 px-8 py-3 rounded-xl font-bold transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSave}
              className="bg-[#1e3a5f] hover:bg-[#162a45] text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 transition-all active:scale-95"
            >
              <Check size={18} />
              <span>Guardar Cambios</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Admin Views ---
function AdminCatalogView() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a5f] tracking-tight">Gestión de Catálogo</h2>
          <p className="text-base sm:text-lg font-medium text-neutral-400 mt-2">Administra las dependencias y plazas disponibles para servicio social.</p>
        </div>
        <button className="bg-[#1e3a5f] hover:bg-[#162a45] text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 transition-all active:scale-95 whitespace-nowrap">
          <Plus size={20} />
          <span>Nueva Dependencia</span>
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-neutral-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50/50 border-b border-neutral-100">
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Dependencia</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Categoría</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Vacantes</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Estado</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {DEPENDENCIES.map((dep) => (
                <tr key={dep.id} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                        <img src={dep.image} alt={dep.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-[#1e3a5f]">{dep.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-neutral-500">{dep.category}</td>
                  <td className="px-6 py-4 text-sm font-bold text-neutral-700">{dep.vacancies} / {dep.maxVacancies}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-600">
                      Activo
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-neutral-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 text-neutral-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AdminReviewsView() {
  const mockStudents = [
    { id: '1', name: 'Carlos Mendoza', control: '21530321', career: 'Ing. Sistemas', status: 'Pendiente Revisión', date: '24 Mar 2026' },
    { id: '2', name: 'Ana Sofía López', control: '21530112', career: 'Ing. Industrial', status: 'Aprobado', date: '23 Mar 2026' },
    { id: '3', name: 'Luis Ramírez', control: '20530998', career: 'Administración', status: 'Rechazado', date: '22 Mar 2026' },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a5f] tracking-tight">Revisión de Expedientes</h2>
        <p className="text-base sm:text-lg font-medium text-neutral-400 mt-2">Evalúa los documentos subidos por los alumnos y genera cartas oficiales.</p>
      </div>

      <div className="bg-white rounded-[2rem] border border-neutral-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/30">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Buscar por nombre o número de control..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-neutral-200 rounded-xl focus:ring-4 focus:ring-[#1e3a5f]/5 focus:border-[#1e3a5f] outline-none transition-all text-sm font-medium"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50/50 border-b border-neutral-100">
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Alumno</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Carrera</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Fecha Envío</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Estado Expediente</th>
                <th className="px-6 py-4 text-[10px] font-bold text-neutral-400 uppercase tracking-widest text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {mockStudents.map((student) => (
                <tr key={student.id} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-[#1e3a5f]">{student.name}</span>
                      <span className="text-xs font-medium text-neutral-400">{student.control}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-neutral-500">{student.career}</td>
                  <td className="px-6 py-4 text-sm font-medium text-neutral-500">{student.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${
                      student.status === 'Aprobado' ? 'bg-emerald-50 text-emerald-600' :
                      student.status === 'Rechazado' ? 'bg-rose-50 text-rose-600' :
                      'bg-orange-50 text-orange-600'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-[#1e3a5f] text-neutral-600 hover:text-white text-xs font-bold rounded-xl transition-colors">
                      <FileSignature size={14} />
                      Revisar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function DocumentsView() {
  const documents = [
    {
      id: '1',
      title: 'Formato de Solicitud',
      description: 'Solicitud oficial de asignación',
      status: 'APROBADO',
      lastModified: '15 Mar 2026',
    },
    {
      id: '2',
      title: 'Carta Compromiso',
      description: 'Aceptación de términos y lineamientos',
      status: 'EN REVISIÓN',
      lastModified: '17 Mar 2026',
    },
    {
      id: '3',
      title: 'Reporte Bimestral 1',
      description: 'Resumen de actividades meses 1 y 2',
      status: 'RECHAZADO',
      lastModified: '18 Mar 2026',
    },
    {
      id: '4',
      title: 'Reporte Bimestral 2',
      description: 'Resumen de actividades meses 3 y 4',
      status: 'BORRADOR',
      lastModified: '18 Mar 2026',
    },
    {
      id: '5',
      title: 'Reporte Bimestral 3',
      description: 'Resumen de actividades meses 5 y 6',
      status: 'PENDIENTE',
      lastModified: null,
    },
    {
      id: '6',
      title: 'Carta de Terminación',
      description: 'Documento final de liberación',
      status: 'PENDIENTE',
      lastModified: null,
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a5f] tracking-tight">Mis Documentos</h2>
        <p className="text-base sm:text-lg font-medium text-neutral-400 mt-2">Gestiona y edita tu expediente de servicio social en línea.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 sm:gap-10">
        {documents.map((doc) => (
          <div key={doc.id}>
            <DocumentCard doc={doc} />
          </div>
        ))}
      </div>
    </div>
  );
}

interface DocumentCardProps {
  doc: {
    id: string;
    title: string;
    description: string;
    status: string;
    lastModified: string | null;
  };
}

function DocumentCard({ doc }: DocumentCardProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'APROBADO':
        return {
          bg: 'bg-emerald-50',
          text: 'text-emerald-600',
          border: 'border-emerald-100',
          icon: <CheckCircle2 size={14} />,
          label: 'APROBADO'
        };
      case 'EN REVISIÓN':
        return {
          bg: 'bg-amber-50',
          text: 'text-amber-600',
          border: 'border-amber-100',
          icon: <Clock size={14} />,
          label: 'EN REVISIÓN'
        };
      case 'RECHAZADO':
        return {
          bg: 'bg-rose-50',
          text: 'text-rose-600',
          border: 'border-rose-100',
          icon: <AlertCircle size={14} />,
          label: 'RECHAZADO'
        };
      case 'BORRADOR':
        return {
          bg: 'bg-blue-50',
          text: 'text-blue-600',
          border: 'border-blue-100',
          icon: <PenLine size={14} />,
          label: 'BORRADOR'
        };
      default:
        return {
          bg: 'bg-neutral-50',
          text: 'text-neutral-500',
          border: 'border-neutral-100',
          icon: <FileText size={14} />,
          label: 'PENDIENTE'
        };
    }
  };

  const status = getStatusConfig(doc.status);
  const isActionable = ['RECHAZADO', 'BORRADOR', 'PENDIENTE'].includes(doc.status);

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-[2rem] p-8 border border-neutral-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all group"
    >
      <div className="flex items-start justify-between mb-8">
        <div className="w-14 h-14 rounded-2xl bg-neutral-50 flex items-center justify-center text-neutral-400 group-hover:bg-[#1e3a5f] group-hover:text-white transition-colors">
          <FileEdit size={24} />
        </div>
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border ${status.bg} ${status.text} ${status.border} text-[10px] font-black tracking-widest uppercase`}>
          {status.icon}
          <span>{status.label}</span>
        </div>
      </div>

      <div className="space-y-2 mb-8">
        <h3 className="text-xl font-black text-[#1e3a5f] tracking-tight">{doc.title}</h3>
        <p className="text-sm font-medium text-neutral-400 leading-relaxed">{doc.description}</p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2 text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
          {doc.lastModified ? (
            <>
              <Clock size={12} />
              <span>Última mod: {doc.lastModified}</span>
            </>
          ) : (
            <span>Sin modificaciones</span>
          )}
        </div>

        {isActionable ? (
          <button className="w-full py-4 bg-[#1e3a5f] hover:bg-[#162a45] text-white rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/10 active:scale-[0.98]">
            <PenLine size={18} />
            <span>Llenar Documento</span>
          </button>
        ) : (
          <button className="w-full py-4 bg-neutral-50 hover:bg-neutral-100 text-[#1e3a5f] rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
            <Eye size={18} />
            <span>Ver Documento</span>
          </button>
        )}
      </div>
    </motion.div>
  );
}

function CatalogView({ onSelectDependency }: { onSelectDependency: (dep: Dependency) => void }) {
  const [filter, setFilter] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDependencyModal, setSelectedDependencyModal] = useState<Dependency | null>(null);
  const [showNewAgreementNotice, setShowNewAgreementNotice] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { name: 'Todos', icon: null },
    { name: 'Internos (ITC)', icon: <GraduationCap size={16} /> },
    { name: 'Gobierno / Ayuntamiento', icon: <Building2 size={16} /> },
    { name: 'Salud / Hospitales', icon: <HeartPulse size={16} /> },
    { name: 'Asociaciones Civiles', icon: <Users size={16} /> },
    { name: 'Justicia / Fiscalías', icon: <Gavel size={16} /> }
  ];

  const filteredDependencies = useMemo(() => {
    return DEPENDENCIES.filter(d => {
      const matchesFilter = filter === 'Todos' || d.category === filter;
      const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           d.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Search & Action */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-[#1e3a5f] transition-colors" size={20} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar dependencia..."
            className="w-full pl-16 pr-6 py-5 bg-white border border-neutral-100 rounded-[1.5rem] shadow-sm focus:ring-4 focus:ring-[#1e3a5f]/5 focus:border-[#1e3a5f] outline-none transition-all placeholder:text-neutral-400 font-medium"
          />
        </div>
        <button 
          onClick={() => setShowNewAgreementNotice(true)}
          className="flex items-center justify-center gap-2 px-8 py-5 bg-white border border-neutral-200 rounded-[1.5rem] shadow-sm hover:shadow-md transition-all text-sm font-bold text-[#1e3a5f] active:scale-95"
        >
          <Plus size={20} />
          <span>Proponer Nuevo Convenio</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0">
        {categories.map(cat => (
          <button
            key={cat.name}
            onClick={() => setFilter(cat.name)}
            className={`px-6 py-3.5 rounded-full text-sm font-bold transition-all whitespace-nowrap border flex items-center gap-2 ${
              filter === cat.name 
                ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-lg shadow-blue-900/20' 
                : 'bg-white text-neutral-500 border-neutral-200 hover:border-neutral-300 active:bg-neutral-50'
            }`}
          >
            {cat.icon}
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-8 h-[400px] animate-pulse border border-neutral-50">
              <div className="h-4 w-24 bg-neutral-100 rounded-full mb-8" />
              <div className="flex justify-between mb-6">
                <div className="w-16 h-16 bg-neutral-100 rounded-2xl" />
                <div className="w-12 h-12 bg-neutral-100 rounded-xl" />
              </div>
              <div className="h-2 bg-neutral-100 rounded-full mb-8" />
              <div className="space-y-3">
                <div className="h-6 bg-neutral-100 rounded-lg w-3/4" />
                <div className="h-4 bg-neutral-100 rounded-lg w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          {filteredDependencies.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 sm:gap-10"
            >
              {filteredDependencies.map(dep => (
                <DependencyCard 
                  key={dep.id} 
                  dependency={dep} 
                  onViewDetails={() => setSelectedDependencyModal(dep)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-neutral-400"
            >
              <Search size={48} className="mb-4 opacity-20" />
              <p className="font-bold uppercase tracking-widest text-xs">Sin resultados</p>
              <p className="text-sm mt-2">Intenta con otros términos o filtros.</p>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Details Modal */}
      <AnimatePresence>
        {selectedDependencyModal && (
          <DependencyDetailsModal 
            dependency={selectedDependencyModal} 
            onClose={() => setSelectedDependencyModal(null)} 
            onSelect={() => onSelectDependency(selectedDependencyModal)}
          />
        )}
      </AnimatePresence>

      {/* New Agreement Notice Modal */}
      <AnimatePresence>
        {showNewAgreementNotice && (
          <NewAgreementNoticeModal 
            onClose={() => setShowNewAgreementNotice(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function NewAgreementNoticeModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-[#1e3a5f]/40 backdrop-blur-md p-4 sm:p-6">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[95vh]"
      >
        {/* Yellow Header */}
        <div className="bg-[#FFC107] p-8 sm:p-10 flex items-center gap-4 sm:gap-6 shrink-0">
          <div className="bg-black/10 p-3 rounded-2xl">
            <AlertTriangle className="w-8 h-8 sm:w-10 h-10 text-black" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-black tracking-tight leading-tight">
            Aviso Importante: Trámite Presencial
          </h3>
        </div>

        {/* Scrollable Content Area */}
        <div className="p-8 sm:p-12 overflow-y-auto custom-scrollbar">
          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 mb-10 flex items-start gap-4">
            <Info className="text-blue-500 shrink-0 mt-1" size={24} />
            <p className="text-blue-900 font-bold text-sm sm:text-base leading-relaxed">
              Por motivos de protocolos de seguridad institucional, el trámite de propuesta de nuevo convenio se realizará de manera <span className="underline">estrictamente presencial</span> en las oficinas de Vinculación.
            </p>
          </div>

          <p className="text-neutral-600 leading-relaxed mb-10 sm:mb-12 font-medium text-base sm:text-lg">
            Si deseas proponer un nuevo convenio, considera los siguientes puntos antes de acudir a la oficina:
          </p>

          <div className="space-y-8 sm:space-y-10">
            {/* Tiempos de Trámite */}
            <div className="flex items-start gap-5 sm:gap-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-orange-50 flex items-center justify-center flex-shrink-0 border border-orange-100">
                <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500" />
              </div>
              <div>
                <h4 className="font-black text-[#1e3a5f] mb-1.5 text-base sm:text-lg">Tiempos de Trámite</h4>
                <p className="text-sm sm:text-base text-neutral-500 leading-relaxed">
                  El trámite de formalización tarda <span className="font-bold text-neutral-800">varios meses</span>. Si tienes prisa por liberar tu servicio, te recomendamos elegir una plaza existente.
                </p>
              </div>
            </div>

            {/* Vigencia Obligatoria */}
            <div className="flex items-start gap-5 sm:gap-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0 border border-blue-100">
                <Calendar className="w-6 h-6 sm:w-7 sm:h-7 text-blue-500" />
              </div>
              <div>
                <h4 className="font-black text-[#1e3a5f] mb-1.5 text-base sm:text-lg">Vigencia Obligatoria</h4>
                <p className="text-sm sm:text-base text-neutral-500 leading-relaxed">
                  El convenio tendrá una vigencia obligatoria mínima de <span className="font-bold text-neutral-800">3 años</span> para futuras generaciones.
                </p>
              </div>
            </div>

            {/* Requisito Documental */}
            <div className="flex items-start gap-5 sm:gap-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-50 flex items-center justify-center flex-shrink-0 border border-emerald-100">
                <FileText className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-500" />
              </div>
              <div>
                <h4 className="font-black text-[#1e3a5f] mb-1.5 text-base sm:text-lg">Requisito Documental</h4>
                <p className="text-sm sm:text-base text-neutral-500 leading-relaxed">
                  La empresa debe tener su documentación legal completa (Acta Constitutiva, Poder Notarial, RFC, etc.) lista para entrega inmediata.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 sm:mt-16">
            <button 
              onClick={onClose}
              className="w-full py-4 sm:py-5 bg-[#1e3a5f] text-white font-black rounded-2xl hover:bg-[#162a45] transition-all active:scale-95 shadow-xl shadow-blue-900/20 text-base sm:text-lg"
            >
              Entendido, volver al catálogo
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DependencyDetailsModal({ dependency, onClose, onSelect }: { dependency: Dependency, onClose: () => void, onSelect: () => void }) {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirm = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowConfirmation(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1e3a5f]/40 backdrop-blur-md p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[2.5rem] p-12 max-w-md w-full text-center shadow-2xl"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="text-emerald-500 w-10 h-10" />
          </div>
          <h3 className="text-3xl font-black text-[#1e3a5f] mb-4 tracking-tight">¡Solicitud Enviada!</h3>
          <p className="text-neutral-500 leading-relaxed mb-10">
            Tu solicitud para <span className="font-bold text-neutral-900">{dependency.name}</span> ha sido registrada con éxito. 
            Pronto recibirás noticias en tu correo institucional.
          </p>
          <button 
            onClick={() => {
              onClose();
              onSelect();
            }}
            className="w-full py-4 bg-[#1e3a5f] text-white font-bold rounded-2xl hover:bg-[#162a45] transition-all shadow-xl shadow-blue-900/20"
          >
            Entendido
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1e3a5f]/40 backdrop-blur-md p-4">
        <motion.div 
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.95 }}
          className="bg-white rounded-[3rem] shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-10 sm:p-12 border-b border-neutral-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl overflow-hidden bg-neutral-50 shadow-inner border border-neutral-100">
                <img src={dependency.image} alt={dependency.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-[#1e3a5f] tracking-tight leading-tight">{dependency.name}</h3>
                <p className="text-base sm:text-lg font-bold text-indigo-500 mt-1">{dependency.subCategory}</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-4 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 rounded-2xl transition-all"
            >
              <X size={32} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-10 sm:p-16 space-y-16 custom-scrollbar">
            {/* Objective */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 text-[#1e3a5f]">
                <Info size={24} className="text-indigo-500" />
                <h4 className="text-sm font-black uppercase tracking-[0.2em]">Objetivo del Programa</h4>
              </div>
              <div className="bg-indigo-50/30 border border-indigo-100/50 rounded-[2rem] p-8">
                <p className="text-neutral-600 leading-relaxed font-medium text-sm sm:text-base">
                  {dependency.objective || 'No hay un objetivo definido para este programa.'}
                </p>
              </div>
            </section>

            {/* Activities */}
            <section className="space-y-6">
              <div className="flex items-center gap-3 text-[#1e3a5f]">
                <Briefcase size={24} className="text-indigo-500" />
                <h4 className="text-sm font-black uppercase tracking-[0.2em]">Actividades a Realizar</h4>
              </div>
              <div className="bg-emerald-50/30 border border-emerald-100/50 rounded-[2rem] p-8 space-y-5">
                {dependency.activities?.map((activity, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 p-1 bg-emerald-100 rounded-full">
                      <CheckCircle2 size={16} className="text-emerald-600" />
                    </div>
                    <span className="text-neutral-600 font-medium text-sm sm:text-base leading-relaxed">{activity}</span>
                  </div>
                ))}
                {!dependency.activities?.length && (
                  <p className="text-neutral-400 text-sm italic">No se han especificado actividades.</p>
                )}
              </div>
            </section>

            {/* Contact & Location */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-[#1e3a5f]">
                <Users size={20} className="text-indigo-500" />
                <h4 className="text-xs font-black uppercase tracking-[0.2em]">Datos de Contacto y Ubicación</h4>
              </div>
              <div className="bg-neutral-50/50 border border-neutral-100 rounded-3xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Titular */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-neutral-100 flex items-center justify-center flex-shrink-0">
                      <User size={20} className="text-neutral-400" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Titular</p>
                      <p className="text-sm sm:text-base font-bold text-neutral-800">{dependency.contact?.titular || 'No disponible'}</p>
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-neutral-100 flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-neutral-400" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Teléfono</p>
                      <p className="text-sm sm:text-base font-bold text-neutral-800">{dependency.contact?.phone || 'No disponible'}</p>
                    </div>
                  </div>
                  {/* Email */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-neutral-100 flex items-center justify-center flex-shrink-0">
                      <FileText size={20} className="text-neutral-400" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Correo Electrónico</p>
                      <p className="text-sm sm:text-base font-bold text-indigo-600 hover:underline cursor-pointer">{dependency.contact?.email || 'No disponible'}</p>
                    </div>
                  </div>
                  {/* Schedule */}
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-neutral-100 flex items-center justify-center flex-shrink-0">
                      <Clock size={20} className="text-neutral-400" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Horario</p>
                      <p className="text-sm sm:text-base font-bold text-neutral-800">{dependency.contact?.schedule || 'No disponible'}</p>
                    </div>
                  </div>
                </div>
                {/* Address */}
                <div className="mt-10 pt-10 border-t border-neutral-100 flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-neutral-100 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-neutral-400" />
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-neutral-400 uppercase tracking-widest mb-1.5">Dirección Completa</p>
                    <p className="text-sm sm:text-base font-bold text-neutral-800 leading-relaxed">{dependency.contact?.address || 'No disponible'}</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="p-8 sm:p-10 border-t border-neutral-100 bg-neutral-50/50 flex flex-col sm:flex-row items-center justify-between gap-8 sticky bottom-0 z-10">
            <div className="flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm sm:text-base font-black text-neutral-900 tracking-tight">{dependency.vacancies} vacantes disponibles</span>
            </div>
            <div className="flex items-center gap-5 w-full sm:w-auto">
              <button 
                onClick={onClose}
                className="flex-1 sm:flex-none px-10 py-5 bg-white border border-neutral-200 text-neutral-600 font-bold rounded-2xl hover:bg-neutral-50 transition-all active:scale-95 text-base"
              >
                Cerrar
              </button>
              <button 
                onClick={() => setShowConfirmation(true)}
                className="flex-1 sm:flex-none px-10 py-5 bg-[#1e3a5f] text-white font-black rounded-2xl hover:bg-[#162a45] transition-all active:scale-95 shadow-xl shadow-blue-900/20 flex items-center justify-center gap-3 text-base"
              >
                <span>Solicitar Vacante</span>
                <CheckCircle2 size={24} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Confirmation Modal Overlay */}
      <AnimatePresence>
        {showConfirmation && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl border border-neutral-100"
            >
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-6">
                <AlertCircle className="text-orange-500 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-[#1e3a5f] mb-3 tracking-tight">¿Confirmar selección?</h3>
              <p className="text-neutral-500 leading-relaxed mb-8">
                Estás por seleccionar <span className="font-bold text-neutral-900">{dependency.name}</span> como tu dependencia. 
                <br /><br />
                <span className="text-orange-600 font-bold">Nota:</span> Puedes cambiar de dependencia más adelante si lo necesitas, pero ten en cuenta que esto podría reiniciar tu conteo de horas y los cupos en otras instituciones son limitados.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowConfirmation(false)}
                  disabled={isSubmitting}
                  className="flex-1 py-4 bg-neutral-50 text-neutral-500 font-bold rounded-2xl hover:bg-neutral-100 transition-all disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleConfirm}
                  disabled={isSubmitting}
                  className="flex-1 py-4 bg-[#1e3a5f] text-white font-bold rounded-2xl hover:bg-[#162a45] transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sí, confirmar'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

interface DependencyCardProps {
  dependency: Dependency;
  onViewDetails: () => void;
}

const DependencyCard: React.FC<DependencyCardProps> = ({ dependency, onViewDetails }) => {
  const statusColors = {
    'Alta Disponibilidad': 'text-emerald-500',
    'Lugares Limitados': 'text-orange-500',
    'Disponible': 'text-emerald-500',
    'Últimos Lugares': 'text-rose-500',
    'Pocos Lugares': 'text-orange-500',
    'Disponibilidad Media': 'text-blue-500'
  };

  const barColors = {
    'Alta Disponibilidad': 'bg-emerald-500',
    'Lugares Limitados': 'bg-orange-500',
    'Disponible': 'bg-emerald-500',
    'Últimos Lugares': 'bg-rose-500',
    'Pocos Lugares': 'bg-orange-500',
    'Disponibilidad Media': 'bg-blue-500'
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-[2rem] border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col p-6 sm:p-8"
    >
      {/* Status Header */}
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <span className={`text-[10px] font-black uppercase tracking-widest ${statusColors[dependency.status]}`}>
          {dependency.status}
        </span>
        <div className={`w-2 h-2 rounded-full ${barColors[dependency.status]}`} />
      </div>

      {/* Image and Vacancies */}
      <div className="flex items-center justify-between mb-5 sm:mb-6">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden bg-neutral-50 shadow-inner">
          <img src={dependency.image} alt={dependency.name} className="w-full h-full object-cover" />
        </div>
        <div className="text-right">
          <span className="text-3xl sm:text-4xl font-black text-neutral-900 block leading-none">{dependency.vacancies}</span>
          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
            {dependency.status === 'Últimos Lugares' || dependency.status === 'Pocos Lugares' ? 'Quedan' : 'Vacantes'}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-neutral-50 rounded-full mb-6 sm:mb-8 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(dependency.vacancies / dependency.maxVacancies) * 100}%` }}
          className={`h-full rounded-full ${barColors[dependency.status]}`} 
        />
      </div>

      {/* Text Content */}
      <div className="flex-1 space-y-1.5 mb-5 sm:mb-6">
        <h4 className="text-lg sm:text-xl font-extrabold text-[#1e3a5f] leading-tight">{dependency.name}</h4>
        <p className="text-xs sm:text-sm font-bold text-indigo-500">{dependency.subCategory}</p>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-neutral-400 mb-6 sm:mb-8">
        <MapPin size={14} className="flex-shrink-0" />
        <span className="text-[10px] font-bold uppercase tracking-widest truncate">{dependency.location}</span>
      </div>

      {/* Action Button */}
      <button 
        onClick={onViewDetails}
        className="w-full bg-neutral-50 hover:bg-[#1e3a5f] text-[#1e3a5f] hover:text-white font-black py-3.5 sm:py-4 rounded-xl sm:rounded-2xl transition-all flex items-center justify-center gap-2 group"
      >
        <span className="text-xs sm:text-sm uppercase tracking-widest">Ver Detalles</span>
        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );
}

function NavItem({ icon, label, active = false, locked = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, locked?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      disabled={locked}
      className={`w-full flex items-center justify-between px-6 py-5 rounded-2xl transition-all ${
        active 
          ? 'bg-neutral-100 text-[#1e3a5f] font-black shadow-sm' 
          : 'text-neutral-400 hover:bg-neutral-50'
      } ${locked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <div className="flex items-center gap-3">
        <span className={active ? 'text-[#1e3a5f]' : 'text-neutral-400'}>{icon}</span>
        <span className="text-sm">{label}</span>
      </div>
      {locked && <Lock size={14} className="text-neutral-300" />}
    </button>
  );
}

function StatusCard({ title, status, icon, color, description }: { title: string, status: string, icon: React.ReactNode, color: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-[2rem] border border-neutral-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">{title}</h3>
        <div className="p-2 rounded-lg bg-neutral-50 border border-neutral-100">
          {icon}
        </div>
      </div>
      <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-lg font-black mb-4 border ${color}`}>
        {status}
      </div>
      <p className="text-sm text-neutral-500 leading-relaxed font-medium">{description}</p>
    </div>
  );
}
