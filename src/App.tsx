import { useState, useEffect, ChangeEvent, FormEvent, ReactNode } from 'react';
import { Users, MessageCircle, CreditCard, Wrench, Menu, X, Check, Eye, EyeOff, AlertCircle, ChevronDown, Download, Mail, Lock, Phone, User, Building, MapPin } from 'lucide-react';

// ============ TIPOS ============
type IconComponent = typeof Users;

interface Feature {
  icon: IconComponent;
  title: string;
  description: string;
}

interface Testimonial {
  name: string;
  position: string;
  organization: string;
  quote: string;
  avatar: string;
}

interface FAQ {
  question: string;
  answer: string;
}

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outlined';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

interface FormInputProps {
  label: string;
  type?: string;
  name: string;
  placeholder?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  helperText?: string | ReactNode;
  required?: boolean;
  icon?: IconComponent;
  showPasswordToggle?: boolean;
}

interface FormSelectProps {
  label: string;
  name: string;
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
  error?: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  residenceName: string;
  address: string;
  rooms: string;
  residenceType: string;
  inviteCode: string;
  acceptTerms: boolean;
}

// ============ CONFIGURACIÓN Y DATOS ============
const COLORS = {
  primary: '#3D9B9B',
  primaryDark: '#2C7373',
  primaryLight: '#E0F2F2',
  secondary: '#FF8A5B',
  secondaryDark: '#E67347',
  accent: '#4A90E2',
  gray900: '#2D3748',
  gray600: '#718096',
  gray100: '#F7FAFC',
  success: '#48BB78',
  error: '#F56565',
};

const features: Feature[] = [
  {
    icon: Users,
    title: 'Gestión de Residentes',
    description: 'Registro automático, perfiles completos y control de acceso en tiempo real.',
  },
  {
    icon: MessageCircle,
    title: 'Comunicación Instantánea',
    description: 'Notificaciones push, avisos generales y chat directo con administración.',
  },
  {
    icon: CreditCard,
    title: 'Control de Pagos',
    description: 'Seguimiento de rentas, pagos en línea y recordatorios automáticos.',
  },
  {
    icon: Wrench,
    title: 'Reportes y Mantenimiento',
    description: 'Los residentes reportan incidencias y tú las gestionas desde el panel.',
  },
];

const testimonials: Testimonial[] = [
  {
    name: 'Laura Martínez',
    position: 'Administradora',
    organization: 'Residencia Universitaria San José',
    quote: 'Ressly redujo en 60% el tiempo que dedicaba a gestión de pagos. Ahora puedo enfocarme en mejorar la experiencia de los estudiantes.',
    avatar: 'LM',
  },
  {
    name: 'Carlos Ruiz',
    position: 'Director',
    organization: 'Casa Estudiantil del Centro',
    quote: 'La comunicación con más de 80 residentes era caótica. Con Ressly todos reciben información al instante.',
    avatar: 'CR',
  },
  {
    name: 'Ana Torres',
    position: 'Gerente',
    organization: 'Residencias Plaza Universidad',
    quote: 'Implementamos Ressly en 3 días. La curva de aprendizaje es prácticamente nula.',
    avatar: 'AT',
  },
];

const faqs: FAQ[] = [
  {
    question: '¿Cuánto cuesta Ressly?',
    answer: 'Ressly es completamente gratuito para residentes. Los administradores tienen planes desde $499/mes según el tamaño de la residencia.',
  },
  {
    question: '¿Necesito instalar algo en mi computadora?',
    answer: 'No. Ressly funciona desde cualquier navegador web. Los residentes usan la app móvil.',
  },
  {
    question: '¿Qué pasa si cambio de residencia?',
    answer: 'Tu cuenta se mantiene activa. Solo cambias de comunidad dentro de la misma app.',
  },
  {
    question: '¿Es seguro el manejo de pagos?',
    answer: 'Sí. Usamos encriptación de nivel bancario y cumplimos con todos los estándares de seguridad.',
  },
  {
    question: '¿Puedo probar antes de contratar?',
    answer: 'Sí. Ofrecemos 30 días de prueba gratuita con todas las funcionalidades.',
  },
];

// ============ COMPONENTES UI REUTILIZABLES ============
const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  onClick, 
  type = 'button', 
  disabled = false, 
  loading = false, 
  className = '' 
}: ButtonProps) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2';
  
  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
  };

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 cursor-pointer';

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return { 
          backgroundColor: COLORS.secondary, 
          color: 'white',
          border: 'none'
        };
      case 'secondary':
        return { 
          border: `2px solid ${COLORS.primary}`, 
          color: COLORS.primary, 
          backgroundColor: 'white' 
        };
      case 'outlined':
        return { 
          border: '2px solid white', 
          color: 'white', 
          backgroundColor: 'transparent' 
        };
      default:
        return {};
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${sizes[size]} ${disabledStyles} ${className}`}
      style={getVariantStyles()}
    >
      {loading ? <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" /> : children}
    </button>
  );
};

const FormInput = ({ 
  label, 
  type = 'text', 
  name, 
  placeholder, 
  value, 
  onChange, 
  error, 
  helperText, 
  required, 
  icon: Icon, 
  showPasswordToggle 
}: FormInputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-2" style={{ color: COLORS.gray900 }}>
        {label} {required && <span style={{ color: COLORS.error }}>*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: COLORS.gray600 }}>
            <Icon size={20} />
          </div>
        )}
        <input
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full px-4 py-3 ${Icon ? 'pl-11' : ''} ${showPasswordToggle ? 'pr-11' : ''} border-2 rounded-lg transition-all duration-200 focus:outline-none`}
          style={{
            borderColor: error ? COLORS.error : COLORS.gray600,
            backgroundColor: 'white',
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = error ? COLORS.error : COLORS.primary}
          onBlur={(e) => e.currentTarget.style.borderColor = error ? COLORS.error : COLORS.gray600}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
            style={{ color: COLORS.gray600 }}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm flex items-center gap-1" style={{ color: COLORS.error }}>
          <AlertCircle size={16} /> {error}
        </p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-sm" style={{ color: COLORS.gray600 }}>{helperText}</p>
      )}
    </div>
  );
};

const FormSelect = ({ label, name, options, value, onChange, required, error }: FormSelectProps) => (
  <div className="mb-4">
    <label className="block text-sm font-medium mb-2" style={{ color: COLORS.gray900 }}>
      {label} {required && <span style={{ color: COLORS.error }}>*</span>}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 focus:outline-none appearance-none bg-white"
      style={{
        borderColor: error ? COLORS.error : COLORS.gray600,
      }}
      onFocus={(e) => e.currentTarget.style.borderColor = error ? COLORS.error : COLORS.primary}
      onBlur={(e) => e.currentTarget.style.borderColor = error ? COLORS.error : COLORS.gray600}
    >
      <option value="">Selecciona una opción</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
    {error && (
      <p className="mt-1 text-sm flex items-center gap-1" style={{ color: COLORS.error }}>
        <AlertCircle size={16} /> {error}
      </p>
    )}
  </div>
);

// ============ COMPONENTES LANDING ============
const Header = ({ onNavigate }: { onNavigate: (page: 'landing' | 'register') => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xl" style={{ backgroundColor: COLORS.primary }}>
              R
            </div>
            <div>
              <div className="font-bold text-xl" style={{ color: COLORS.primary }}>ressly</div>
              <div className="text-xs" style={{ color: COLORS.gray600 }}>TODO EN ORDEN</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray900 }}>Características</a>
            <a href="#testimonials" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray900 }}>Testimonios</a>
            <a href="#faq" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray900 }}>FAQ</a>
            <Button variant="secondary" size="small" onClick={() => onNavigate('register')}>
              Registrarme
            </Button>
          </nav>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} style={{ color: COLORS.gray900 }}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t" style={{ backgroundColor: COLORS.gray100 }}>
          <nav className="flex flex-col p-4 gap-3">
            <a href="#features" className="py-2" onClick={() => setIsMenuOpen(false)} style={{ color: COLORS.gray900 }}>Características</a>
            <a href="#testimonials" className="py-2" onClick={() => setIsMenuOpen(false)} style={{ color: COLORS.gray900 }}>Testimonios</a>
            <a href="#faq" className="py-2" onClick={() => setIsMenuOpen(false)} style={{ color: COLORS.gray900 }}>FAQ</a>
            <Button variant="primary" size="small" onClick={() => { setIsMenuOpen(false); onNavigate('register'); }}>
              Registrarme
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

const Hero = () => (
  <section className="pt-24 pb-16 px-4" style={{ background: `linear-gradient(135deg, ${COLORS.primaryLight} 0%, ${COLORS.gray100} 100%)` }}>
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <div className="inline-block px-3 py-1 rounded-full text-sm font-medium mb-4" style={{ backgroundColor: COLORS.success, color: 'white' }}>
            ✓ Gratis para residentes
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ color: COLORS.gray900, fontFamily: 'Poppins, sans-serif' }}>
            Transforma la gestión de tu residencia estudiantil
          </h1>
          <p className="text-lg md:text-xl mb-8" style={{ color: COLORS.gray600 }}>
            Ressly simplifica la administración, comunicación y pagos de tu residencia. Todo en una sola plataforma, accesible desde cualquier dispositivo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button variant="primary" size="large">
              <Download size={20} /> Descargar para iOS
            </Button>
            <Button variant="secondary" size="large">
              <Download size={20} /> Descargar para Android
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-64 h-96 rounded-3xl flex items-center justify-center shadow-2xl" style={{ backgroundColor: COLORS.primary }}>
            <div className="text-white text-center p-8">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-sm opacity-80">Mockup de la app aquí</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, description }: Feature) => (
  <div className="p-6 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
    <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: COLORS.primaryLight }}>
      <Icon size={32} style={{ color: COLORS.primary }} />
    </div>
    <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.gray900 }}>{title}</h3>
    <p style={{ color: COLORS.gray600 }}>{description}</p>
  </div>
);

const FeaturesSection = () => (
  <section id="features" className="py-20 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: COLORS.gray900, fontFamily: 'Poppins, sans-serif' }}>
          Todo lo que necesitas, en un solo lugar
        </h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </div>
  </section>
);

const TestimonialCard = ({ name, position, organization, quote, avatar }: Testimonial) => (
  <div className="p-6 rounded-xl bg-white shadow-md border-l-4" style={{ borderColor: COLORS.primary }}>
    <p className="text-lg mb-4 italic" style={{ color: COLORS.gray900 }}>"{quote}"</p>
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: COLORS.primary }}>
        {avatar}
      </div>
      <div>
        <div className="font-semibold" style={{ color: COLORS.gray900 }}>{name}</div>
        <div className="text-sm" style={{ color: COLORS.gray600 }}>{position}, {organization}</div>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => (
  <section id="testimonials" className="py-20 px-4" style={{ backgroundColor: COLORS.gray100 }}>
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: COLORS.gray900, fontFamily: 'Poppins, sans-serif' }}>
          Residencias que confían en Ressly
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard key={index} {...testimonial} />
        ))}
      </div>
    </div>
  </section>
);

const CTASection = ({ onNavigate }: { onNavigate: (page: 'landing' | 'register') => void }) => (
  <section className="py-20 px-4" style={{ backgroundColor: COLORS.primaryLight }}>
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: COLORS.gray900, fontFamily: 'Poppins, sans-serif' }}>
        ¿Administras una residencia?
      </h2>
      <p className="text-lg mb-8" style={{ color: COLORS.gray600 }}>
        Regístrate y comienza a gestionar tu residencia de forma profesional. Sin costos iniciales, sin contratos largos.
      </p>
      <Button variant="primary" size="large" onClick={() => onNavigate('register')}>
        Registrarme como administrador
      </Button>
      <p className="mt-4 text-sm" style={{ color: COLORS.gray600 }}>* Requiere código de invitación</p>
    </div>
  </section>
);

const FAQItem = ({ question, answer }: FAQ) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b" style={{ borderColor: COLORS.gray600 }}>
      <button
        className="w-full py-4 flex justify-between items-center text-left hover:opacity-80 transition-opacity"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold" style={{ color: COLORS.gray900 }}>{question}</span>
        <ChevronDown size={20} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} style={{ color: COLORS.primary }} />
      </button>
      {isOpen && (
        <div className="pb-4" style={{ color: COLORS.gray600 }}>
          {answer}
        </div>
      )}
    </div>
  );
};

const FAQSection = () => (
  <section id="faq" className="py-20 px-4">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: COLORS.gray900, fontFamily: 'Poppins, sans-serif' }}>
          Preguntas frecuentes
        </h2>
      </div>
      <div>
        {faqs.map((faq, index) => (
          <FAQItem key={index} {...faq} />
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-4" style={{ backgroundColor: COLORS.gray900 }}>
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xl" style={{ backgroundColor: COLORS.primary }}>
              R
            </div>
            <div>
              <div className="font-bold text-xl text-white">ressly</div>
              <div className="text-xs" style={{ color: COLORS.gray600 }}>TODO EN ORDEN</div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-white">Producto</h4>
          <ul className="space-y-2">
            <li><a href="#features" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray600 }}>Características</a></li>
            <li><a href="#" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray600 }}>Precios</a></li>
            <li><a href="#faq" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray600 }}>FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-white">Empresa</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray600 }}>Sobre nosotros</a></li>
            <li><a href="#" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray600 }}>Contacto</a></li>
            <li><a href="#" className="hover:opacity-80 transition-opacity" style={{ color: COLORS.gray600 }}>Términos y Condiciones</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-white">Descargas</h4>
          <div className="space-y-2">
            <div className="px-4 py-2 border border-white/30 rounded-lg text-sm text-white">App Store</div>
            <div className="px-4 py-2 border border-white/30 rounded-lg text-sm text-white">Google Play</div>
          </div>
        </div>
      </div>
      <div className="border-t pt-8 text-center" style={{ borderColor: COLORS.gray600, color: COLORS.gray600 }}>
        <p>© 2025 Ressly. Todos los derechos reservados.</p>
      </div>
    </div>
  </footer>
);

// ============ PÁGINA DE REGISTRO ============
const PasswordStrengthIndicator = ({ password }: { password: string }) => {
  const requirements = [
    { text: 'Al menos 8 caracteres', met: password.length >= 8 },
    { text: 'Una letra mayúscula', met: /[A-Z]/.test(password) },
    { text: 'Un número', met: /\d/.test(password) },
    { text: 'Un carácter especial', met: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
  ];

  const strength = requirements.filter(r => r.met).length;
  const strengthLabel = ['Muy débil', 'Débil', 'Media', 'Buena', 'Fuerte'][strength];
  const strengthColor = [COLORS.error, COLORS.error, COLORS.secondaryDark, COLORS.accent, COLORS.success][strength];

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition-all duration-300"
            style={{ backgroundColor: i <= strength ? strengthColor : '#E2E8F0' }}
          />
        ))}
      </div>
      <p className="text-sm mb-2" style={{ color: strengthColor }}>{strengthLabel}</p>
      <div className="space-y-1">
        {requirements.map((req, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm">
            <Check size={16} style={{ color: req.met ? COLORS.success : COLORS.gray600 }} />
            <span style={{ color: req.met ? COLORS.success : COLORS.gray600 }}>{req.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminRegisterForm = ({ onBack }: { onBack: () => void }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    residenceName: '',
    address: '',
    rooms: '',
    residenceType: '',
    inviteCode: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target;
    const name = target.name as keyof FormData;
    const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    
    if (formData.name.length < 3) newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Ingresa un correo electrónico válido';
    if (!/^\+?\d{10,}$/.test(formData.phone.replace(/\s/g, ''))) newErrors.phone = 'Ingresa un número de teléfono válido';
    
    const passwordValid = formData.password.length >= 8 && /[A-Z]/.test(formData.password) && /\d/.test(formData.password) && /[!@#$%^&*(),.?":{}|<>]/.test(formData.password);
    if (!passwordValid) newErrors.password = 'La contraseña no cumple los requisitos mínimos';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Las contraseñas no coinciden';
    
    if (formData.residenceName.length < 5) newErrors.residenceName = 'El nombre debe tener al menos 5 caracteres';
    if (formData.address.length < 10) newErrors.address = 'Ingresa una dirección completa';
    const roomsNum = parseInt(formData.rooms);
    if (isNaN(roomsNum) || roomsNum < 5 || roomsNum > 500) newErrors.rooms = 'Debe ser un número entre 5 y 500';
    if (!formData.residenceType) newErrors.residenceType = 'Selecciona un tipo de residencia';
    if (formData.inviteCode.length !== 6) newErrors.inviteCode = 'El código debe tener 6 caracteres';
    if (!formData.acceptTerms) newErrors.acceptTerms = 'Debes aceptar los términos para continuar';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    
    // Simular llamada API
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLoading(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full text-center p-8 bg-white rounded-2xl shadow-xl">
          <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ backgroundColor: COLORS.success }}>
            <Check size={40} color="white" />
          </div>
          <h2 className="text-3xl font-bold mb-4" style={{ color: COLORS.gray900 }}>¡Bienvenido a Ressly!</h2>
          <p className="mb-6" style={{ color: COLORS.gray600 }}>
            Tu cuenta ha sido creada. Te hemos enviado un correo de verificación a <strong>{formData.email}</strong>
          </p>
          <Button variant="primary" size="large" onClick={onBack}>
            Ir al inicio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 pt-20 pb-12" style={{ backgroundColor: COLORS.gray100 }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: COLORS.gray900 }}>
            Comienza a gestionar tu residencia hoy
          </h1>
          <p style={{ color: COLORS.gray600 }}>Crea tu cuenta de administrador en menos de 2 minutos</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <h3 className="text-xl font-semibold mb-6" style={{ color: COLORS.gray900 }}>Información Personal</h3>
          
          <FormInput
            label="Nombre completo"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Juan Pérez García"
            required
            icon={User}
            error={errors.name}
          />

          <FormInput
            label="Correo electrónico"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="tu@correo.com"
            required
            icon={Mail}
            error={errors.email}
          />

          <FormInput
            label="Teléfono"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+52 444 123 4567"
            required
            icon={Phone}
            error={errors.phone}
          />

          <FormInput
            label="Contraseña"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
            icon={Lock}
            showPasswordToggle
            error={errors.password}
          />

          {formData.password && <PasswordStrengthIndicator password={formData.password} />}

          <FormInput
            label="Confirmar contraseña"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
            required
            icon={Lock}
            showPasswordToggle
            error={errors.confirmPassword}
          />

          <div className="border-t my-8" style={{ borderColor: COLORS.gray600 }} />

          <h3 className="text-xl font-semibold mb-6" style={{ color: COLORS.gray900 }}>Información de la Residencia</h3>

          <FormInput
            label="Nombre de la residencia"
            name="residenceName"
            value={formData.residenceName}
            onChange={handleChange}
            placeholder="Residencia Estudiantil San Francisco"
            required
            icon={Building}
            error={errors.residenceName}
          />

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2" style={{ color: COLORS.gray900 }}>
              Dirección completa <span style={{ color: COLORS.error }}>*</span>
            </label>
            <div className="relative">
              <div className="absolute left-3 top-3" style={{ color: COLORS.gray600 }}>
                <MapPin size={20} />
              </div>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Calle, número, colonia, código postal, ciudad, estado"
                required
                rows={3}
                className="w-full px-4 py-3 pl-11 border-2 rounded-lg transition-all duration-200 focus:outline-none resize-none"
                style={{
                  borderColor: errors.address ? COLORS.error : COLORS.gray600,
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = errors.address ? COLORS.error : COLORS.primary}
                onBlur={(e) => e.currentTarget.style.borderColor = errors.address ? COLORS.error : COLORS.gray600}
              />
            </div>
            {errors.address && (
              <p className="mt-1 text-sm flex items-center gap-1" style={{ color: COLORS.error }}>
                <AlertCircle size={16} /> {errors.address}
              </p>
            )}
          </div>

          <FormInput
            label="Número de habitaciones/unidades"
            type="number"
            name="rooms"
            value={formData.rooms}
            onChange={handleChange}
            placeholder="50"
            required
            error={errors.rooms}
            helperText="Mínimo 5, máximo 500"
          />

          <FormSelect
            label="Tipo de residencia"
            name="residenceType"
            value={formData.residenceType}
            onChange={handleChange}
            required
            error={errors.residenceType}
            options={[
              { value: 'estudiantil', label: 'Residencia estudiantil' },
              { value: 'universitaria', label: 'Residencia universitaria' },
              { value: 'departamentos', label: 'Departamentos amueblados' },
              { value: 'huespedes', label: 'Casa de huéspedes' },
              { value: 'otro', label: 'Otro' },
            ]}
          />

          <div className="border-t my-8" style={{ borderColor: COLORS.gray600 }} />

          <h3 className="text-xl font-semibold mb-6" style={{ color: COLORS.gray900 }}>Código de Invitación</h3>

          <FormInput
            label="Código de invitación"
            name="inviteCode"
            value={formData.inviteCode.toUpperCase()}
            onChange={handleChange}
            placeholder="XXXXXX"
            required
            error={errors.inviteCode}
            helperText={
              <span>
                ¿No tienes código?{' '}
                <a href="#" style={{ color: COLORS.accent }} className="hover:underline">
                  Solicítalo aquí
                </a>
              </span>
            }
          />

          <div className="mb-6">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                className="mt-1"
                style={{ accentColor: COLORS.primary }}
              />
              <span className="text-sm" style={{ color: COLORS.gray900 }}>
                Acepto los{' '}
                <a href="#" style={{ color: COLORS.accent }} className="hover:underline">
                  Términos y Condiciones
                </a>{' '}
                y la{' '}
                <a href="#" style={{ color: COLORS.accent }} className="hover:underline">
                  Política de Privacidad
                </a>
              </span>
            </label>
            {errors.acceptTerms && (
              <p className="mt-2 text-sm flex items-center gap-1" style={{ color: COLORS.error }}>
                <AlertCircle size={16} /> {errors.acceptTerms}
              </p>
            )}
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            size="large" 
            className="w-full mb-4"
            loading={loading}
            disabled={loading}
          >
            {loading ? 'Creando tu cuenta...' : 'Crear cuenta'}
          </Button>

          <p className="text-center text-sm" style={{ color: COLORS.gray600 }}>
            ¿Ya tienes cuenta?{' '}
            <button type="button" onClick={onBack} style={{ color: COLORS.accent }} className="hover:underline">
              Inicia sesión
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

// ============ COMPONENTE PRINCIPAL ============
const App = () => {
  const [currentPage, setCurrentPage] = useState<'landing' | 'register'>('landing');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  if (currentPage === 'register') {
    return (
      <>
        <Header onNavigate={setCurrentPage} />
        <AdminRegisterForm onBack={() => setCurrentPage('landing')} />
      </>
    );
  }

  return (
    <>
      <Header onNavigate={setCurrentPage} />
      <Hero />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection onNavigate={setCurrentPage} />
      <FAQSection />
      <Footer />
    </>
  );
};

export default App;