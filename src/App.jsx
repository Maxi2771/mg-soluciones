import React, { useState, useMemo } from 'react';
import {
  Search,
  ShoppingCart,
  User,
  Wrench,
  ShieldCheck,
  MapPin,
  CreditCard,
  Clock,
  CheckCircle2,
  Phone,
  Plus,
  Minus,
  Trash2,
  X,
  ArrowRight,
  Zap,
  ThermometerSnowflake,
  Settings,
  ClipboardCheck,
  ExternalLink,
  Copy,
  Check,
  Menu,
  Sparkles,
  Store,
  Truck
} from 'lucide-react';

// --- DATOS INICIALES DEL CATÁLOGO ---
const PRODUCTS_DATA = [
  {
    id: 1,
    sku: 'REF-FM15G',
    name: 'Filtro molecular 15G «Harris»',
    category: 'Refrigeración',
    brand: 'Universal',
    compatibility: 'Heladeras familiares y comerciales',
    price: 3900,
    stock: true,
    badge: 'Más vendido',
    iconType: 'filter'
  },
  {
    id: 2,
    sku: 'LAV-BDN01',
    name: 'Botonera Drean Next Original',
    category: 'Lavarropas',
    brand: 'Drean',
    compatibility: 'Drean Next 6.06 / 7.10 / 8.12',
    price: 18500,
    stock: true,
    badge: 'Original',
    iconType: 'board'
  },
  {
    id: 3,
    sku: 'LAV-EBA40',
    name: 'Electrobomba Askoll Universal',
    category: 'Lavarropas',
    brand: 'Universal',
    compatibility: 'Drean, Whirlpool, Aurora, Patriot',
    price: 14200,
    stock: true,
    badge: null,
    iconType: 'pump'
  },
  {
    id: 4,
    sku: 'LAV-CJM04',
    name: 'Correa JM Corta Alta Resistencia',
    category: 'Lavarropas',
    brand: 'Drean',
    compatibility: 'Lavarropas carga superior y frontal',
    price: 6800,
    stock: true,
    badge: null,
    iconType: 'belt'
  },
  {
    id: 5,
    sku: 'LAV-KES12',
    name: 'Kit Eje Soporte Tambor Drean',
    category: 'Lavarropas',
    brand: 'Drean',
    compatibility: 'Drean Blue 6.06 / 7.09 / Concept',
    price: 29900,
    stock: true,
    badge: 'Kit completo',
    iconType: 'bearing'
  },
  {
    id: 6,
    sku: 'REF-VC07',
    name: 'Válvula de servicio con chicote 7 CM',
    category: 'Refrigeración',
    brand: 'Universal',
    compatibility: 'Sistemas R134a / R22 / R410A',
    price: 4500,
    stock: true,
    badge: null,
    iconType: 'valve'
  },
  {
    id: 7,
    sku: 'REF-GR410',
    name: 'Garrafa Gas Refrigerante R410A (750g)',
    category: 'Refrigeración',
    brand: 'Samsung',
    compatibility: 'Aires Acondicionados Inverter y Split',
    price: 34500,
    stock: true,
    badge: 'Envío rápido',
    iconType: 'gas'
  },
  {
    id: 8,
    sku: 'FER-TRX06',
    name: 'Pack x6 Tornillos Soporte Drean TORX',
    category: 'Ferretería',
    brand: 'Whirlpool',
    compatibility: 'Anclaje estrella / soporte tambor',
    price: 3200,
    stock: true,
    badge: null,
    iconType: 'screw'
  }
];

const SERVICES_DATA = [
  {
    id: 'express',
    title: 'Servicio Técnico Express',
    description: 'Reparación en el día de electrodomésticos a domicilio con repuestos originales.',
    ctaText: 'Consultar por WhatsApp',
    variant: 'whatsapp',
    defaultService: 'Reparación urgente a domicilio',
    tag: 'Atención en el día'
  },
  {
    id: 'preventivo',
    title: 'Mantenimiento Preventivo',
    description: 'Evitá roturas costosas, limpiá circuitos y alargá la vida útil de tus equipos.',
    ctaText: 'Agendar Servicio',
    variant: 'primary',
    defaultService: 'Mantenimiento preventivo y limpieza',
    tag: 'Ideal empresas y hogares'
  },
  {
    id: 'instalaciones',
    title: 'Instalaciones Oficiales',
    description: 'Instalaciones seguras de aires acondicionados y equipos con garantía matriculada.',
    ctaText: 'Pedir Cotización',
    variant: 'primary',
    defaultService: 'Instalación de equipo nuevo',
    tag: 'Garantía escrita'
  }
];

// --- COMPONENTES VISUALES SVG (LOGO E ILUSTRACIONES DE REPUESTOS) ---
const BrandLogo = ({ darkText = true }) => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 shadow-xs">
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
        {/* Engranaje azul técnico */}
        <path
          d="M20 7.5L22.1 5.2L25.2 6.4L25.5 9.6L28.1 11.1L31.1 9.8L33 12.5L31 15L31.8 18L34.8 19.2L34.8 22.5L31.8 23.7L31 26.7L33 29.2L31.1 31.9L28.1 30.6L25.5 32.1L25.2 35.3L22.1 36.5L20 34.2L17.9 36.5L14.8 35.3L14.5 32.1L11.9 30.6L8.9 31.9L7 29.2L9 26.7L8.2 23.7L5.2 22.5L5.2 19.2L8.2 18L9 15L7 12.5L8.9 9.8L11.9 11.1L14.5 9.6L14.8 6.4L17.9 5.2L20 7.5Z"
          stroke="#1D4ED8"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20.8" r="7.5" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
        {/* Rayo naranja industrial */}
        <path
          d="M21.5 11.5L14.5 21.5H19.8L18.2 30.5L25.8 19.8H20.4L21.5 11.5Z"
          fill="#F97316"
          stroke="#EA580C"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className="leading-none">
      <span className={`block text-xl font-extrabold tracking-tight ${darkText ? 'text-[#1D4ED8]' : 'text-white'}`}>
        MG
      </span>
      <span className="block text-xs font-bold tracking-wide text-[#F97316] uppercase">
        Soluciones
      </span>
    </div>
  </div>
);

const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.475 1.331 4.988L2 22l5.184-1.359a9.927 9.927 0 0 0 4.847 1.261h.004c5.515 0 9.968-4.453 9.968-9.969 0-2.663-1.037-5.167-2.92-7.05A9.903 9.903 0 0 0 12.031 2zm5.82 14.274c-.246.693-1.434 1.326-1.988 1.409-.51.076-1.155.108-1.864-.117-.43-.136-.982-.318-1.691-.624-2.976-1.285-4.919-4.283-5.068-4.481-.148-.198-1.211-1.611-1.211-3.073 0-1.462.766-2.181 1.038-2.478.272-.297.594-.371.792-.371.198 0 .396.002.569.01.183.009.428-.069.669.511.247.594.841 2.056.915 2.205.074.148.124.322.025.52-.099.198-.148.322-.297.495-.148.173-.312.387-.445.52-.149.148-.304.309-.13.606.173.297.769 1.269 1.651 2.055 1.135 1.012 2.092 1.326 2.389 1.474.297.149.47.124.643-.074.173-.198.742-.866.94-1.163.198-.297.396-.247.668-.148.272.099 1.731.816 2.028.965.297.148.495.223.569.346.074.124.074.718-.172 1.411z" />
  </svg>
);

const ProductIllustration = ({ type }) => {
  switch (type) {
    case 'filter':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <rect x="48" y="8" width="24" height="8" rx="2" fill="#94A3B8" />
          <rect x="42" y="16" width="36" height="58" rx="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <rect x="46" y="30" width="28" height="24" rx="2" fill="#1D4ED8" />
          <text x="60" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">HARRIS</text>
          <rect x="52" y="74" width="16" height="8" rx="2" fill="#64748B" />
        </svg>
      );
    case 'board':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <rect x="16" y="22" width="88" height="46" rx="8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="36" cy="45" r="11" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.5" />
          <line x1="36" y1="36" x2="36" y2="45" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="56" y="33" width="38" height="14" rx="3" fill="#0F172A" />
          <circle cx="62" cy="56" r="3" fill="#16A34A" />
          <circle cx="74" cy="56" r="3" fill="#CBD5E1" />
          <circle cx="86" cy="56" r="3" fill="#F97316" />
        </svg>
      );
    case 'pump':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <rect x="24" y="28" width="34" height="34" rx="4" fill="#64748B" />
          <rect x="30" y="34" width="22" height="22" rx="2" fill="#CBD5E1" />
          <circle cx="72" cy="45" r="20" fill="#2563EB" stroke="#1E40AF" strokeWidth="2" />
          <circle cx="72" cy="45" r="9" fill="#93C5FD" />
          <rect x="86" y="36" width="16" height="12" rx="2" fill="#1D4ED8" />
        </svg>
      );
    case 'belt':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <ellipse cx="60" cy="45" rx="36" ry="22" fill="none" stroke="#1E293B" strokeWidth="9" />
          <ellipse cx="60" cy="45" rx="36" ry="22" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      );
    case 'bearing':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <path d="M60 15L60 45M60 45L34 65M60 45L86 65" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
          <circle cx="60" cy="45" r="14" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
          <circle cx="60" cy="45" r="6" fill="#F97316" />
        </svg>
      );
    case 'valve':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <rect x="30" y="38" width="36" height="14" rx="2" fill="#D97706" />
          <rect x="22" y="35" width="10" height="20" rx="2" fill="#B45309" />
          <path d="M66 45H98" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'gas':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <rect x="42" y="22" width="36" height="54" rx="8" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
          <rect x="52" y="12" width="16" height="10" rx="2" fill="#94A3B8" />
          <text x="60" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">R410A</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-20">
          <g transform="translate(36, 20)">
            <rect x="6" y="12" width="8" height="36" rx="2" fill="#64748B" />
            <rect x="2" y="8" width="16" height="6" rx="2" fill="#475569" />
            <rect x="28" y="12" width="8" height="36" rx="2" fill="#64748B" />
            <rect x="24" y="8" width="16" height="6" rx="2" fill="#475569" />
          </g>
        </svg>
      );
  }
};

// --- FORMATEADOR DE MONEDA ARS ---
const formatARS = (amount) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(amount);

export default function App() {
  // Estados principales
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [cart, setCart] = useState([
    { ...PRODUCTS_DATA[0], quantity: 1 }
  ]);
  const [deliveryMethod, setDeliveryMethod] = useState('retiro'); // 'retiro' | 'envio'
  const [copiedSku, setCopiedSku] = useState(null);

  // Modales y Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [accountMode, setAccountMode] = useState('login'); // 'login' | 'register'
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [accountFeedback, setAccountFeedback] = useState('');

  // Estado formulario servicio técnico
  const [serviceForm, setServiceForm] = useState({
    serviceType: 'Reparación urgente a domicilio',
    appliance: 'Lavarropas',
    brand: 'Drean',
    zone: '',
    problem: ''
  });

  // Filtrado en tiempo real de productos
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((item) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.compatibility.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'Todos' || item.category === selectedCategory;

      const matchesBrand =
        selectedBrand === 'Todas' || item.brand === selectedBrand;

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [searchQuery, selectedCategory, selectedBrand]);

  // Filtrado en tiempo real de servicios si el usuario escribe en el buscador
  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return SERVICES_DATA;
    const q = searchQuery.toLowerCase();
    const matches = SERVICES_DATA.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
    return matches.length > 0 ? matches : SERVICES_DATA;
  }, [searchQuery]);

  // Cálculos del carrito
  const totalItems = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const shippingCost = deliveryMethod === 'envio' && subtotal > 0 ? 4500 : 0;
  const totalFinal = subtotal + shippingCost;

  // Acciones del carrito
  const addToCart = (product) => {
    setCheckoutSuccess(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const copySku = (sku) => {
    navigator.clipboard?.writeText(sku);
    setCopiedSku(sku);
    setTimeout(() => setCopiedSku(null), 1800);
  };

  const openServiceModal = (defaultType = 'Reparación urgente a domicilio') => {
    setServiceForm((prev) => ({ ...prev, serviceType: defaultType }));
    setIsServiceModalOpen(true);
  };

  // Generador de mensaje de WhatsApp para pedidos
  const getOrderWhatsAppUrl = () => {
    const lines = cart.map(
      (item) => `• ${item.quantity}x ${item.name} (${item.sku}) - ${formatARS(item.price * item.quantity)}`
    );
    const entrega =
      deliveryMethod === 'retiro'
        ? 'Retiro en local (Gratis)'
        : `Envío a domicilio (${formatARS(shippingCost)})`;
    const text = `Hola *MG Soluciones*! Quiero realizar el siguiente pedido:\n\n${lines.join(
      '\n'
    )}\n\n*Entrega:* ${entrega}\n*Total estimado:* ${formatARS(totalFinal)}\n\n¿Me confirman disponibilidad y link de pago?`;
    return `https://wa.me/5491100000000?text=${encodeURIComponent(text)}`;
  };

  // Generador de mensaje de WhatsApp para servicio técnico
  const getServiceWhatsAppUrl = () => {
    const text = `Hola *MG Soluciones*! Necesito solicitar un turno:\n\n• *Servicio:* ${
      serviceForm.serviceType
    }\n• *Equipo:* ${serviceForm.appliance}\n• *Marca:* ${
      serviceForm.brand
    }\n• *Zona / Barrio:* ${
      serviceForm.zone || 'A coordinar'
    }\n• *Falla / Consulta:* ${
      serviceForm.problem || 'Revisión general'
    }`;
    return `https://wa.me/5491100000000?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* 1. NAVBAR PEGAJOSA */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-3 gap-4">
            {/* Logo */}
            <a href="#inicio" className="shrink-0 focus:outline-none">
              <BrandLogo />
            </a>

            {/* Links de Navegación (Desktop) */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
              <a href="#inicio" className="text-[#1D4ED8] hover:text-blue-800 transition-colors">
                Inicio
              </a>
              <a href="#servicios" className="hover:text-[#1D4ED8] transition-colors">
                Servicios
              </a>
              <a href="#repuestos" className="hover:text-[#1D4ED8] transition-colors">
                Repuestos
              </a>
              <a href="#contacto" className="hover:text-[#1D4ED8] transition-colors">
                Contacto
              </a>
              <button
                onClick={() => openServiceModal('Urgencia 24hs')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 text-[#F97316] border border-orange-200 hover:bg-orange-100 transition-colors text-xs font-bold cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                Urgencias 24h
              </button>
            </nav>

            {/* Buscador en vivo */}
            <div className="hidden md:flex flex-1 max-w-md relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscá repuestos, marcas o servicios..."
                className="w-full pl-10 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-full text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Acciones: Mi Cuenta y Carrito */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  setAccountFeedback('');
                  setIsAccountModalOpen(true);
                }}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
              >
                <User className="w-4 h-4 text-[#1D4ED8]" />
                <span>Mi Cuenta</span>
              </button>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center justify-center p-2.5 bg-[#1D4ED8] text-white rounded-xl hover:bg-blue-800 transition-all shadow-xs cursor-pointer"
                aria-label="Abrir carrito"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="ml-1.5 text-xs font-bold hidden sm:inline">Carrito</span>
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#F97316] text-white text-[11px] font-extrabold shadow-xs">
                  {totalItems}
                </span>
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                aria-label="Menú"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Buscador móvil + Menú desplegable */}
          <div className="md:hidden pb-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscá repuestos, marcas o servicios..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="lg:hidden py-3 border-t border-slate-100 flex flex-col gap-2 text-sm font-semibold">
              <a href="#inicio" onClick={() => setIsMobileMenuOpen(false)} className="px-2 py-1.5 text-[#1D4ED8]">
                Inicio
              </a>
              <a href="#servicios" onClick={() => setIsMobileMenuOpen(false)} className="px-2 py-1.5 text-slate-700">
                Servicios
              </a>
              <a href="#repuestos" onClick={() => setIsMobileMenuOpen(false)} className="px-2 py-1.5 text-slate-700">
                Repuestos
              </a>
              <a href="#contacto" onClick={() => setIsMobileMenuOpen(false)} className="px-2 py-1.5 text-slate-700">
                Contacto
              </a>
              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openServiceModal('Urgencia 24hs');
                  }}
                  className="flex-1 py-2 px-3 rounded-lg bg-orange-50 text-[#F97316] font-bold text-center"
                >
                  Urgencias 24h
                </button>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAccountModalOpen(true);
                  }}
                  className="flex-1 py-2 px-3 rounded-lg border border-slate-200 text-slate-700 font-semibold text-center"
                >
                  Mi Cuenta
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Columna Izquierda: Textos y CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/80 text-[#1D4ED8] text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                ATENCIÓN A HOGARES, CONSORCIOS Y COMERCIOS
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F172A] tracking-tight leading-[1.1]">
                Servicio Técnico &{' '}
                <span className="text-[#1D4ED8]">Repuestos Originales</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Reparación y mantenimiento de lavarropas, heladeras y aire acondicionado con{' '}
                <strong className="font-semibold text-slate-800">garantía escrita</strong>. Conseguí el repuesto exacto o coordiná una visita técnica hoy mismo.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  onClick={() => openServiceModal('Reparación urgente a domicilio')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm sm:text-base shadow-md shadow-orange-500/20 transition-all cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Solicitar Técnico Ahora
                </button>

                <a
                  href="#repuestos"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-sm sm:text-base shadow-sm transition-all"
                >
                  Ver Repuestos
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Mini indicadores de marcas */}
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                <span>Trabajamos con todas las marcas:</span>
                <span className="font-bold text-slate-700">Drean • Whirlpool • Samsung • LG • Electrolux • Gafa</span>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta Visual Técnica + Badge Matriculados */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl bg-white border border-slate-200 p-6 shadow-xl shadow-slate-200/60">
                {/* Ilustración de taller técnico moderno */}
                <div className="rounded-xl bg-gradient-to-tr from-blue-600 to-blue-500 p-6 text-white relative overflow-hidden">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="inline-block px-2.5 py-1 rounded-md bg-white/15 text-xs font-semibold mb-2">
                        Diagnóstico preciso
                      </span>
                      <h3 className="text-xl font-bold leading-snug">
                        Asistencia Técnica Especializada
                      </h3>
                      <p className="text-blue-100 text-xs mt-1">
                        Línea Blanca • Refrigeración • Climatización
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Wrench className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Tarjetas internas de estado en vivo */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="bg-white/10 backdrop-blur-xs rounded-lg p-3 border border-white/15">
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-100">
                        <ThermometerSnowflake className="w-4 h-4 text-orange-300" />
                        Refrigeración
                      </div>
                      <p className="text-sm font-bold mt-1">Carga de gas y placas</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-xs rounded-lg p-3 border border-white/15">
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-100">
                        <Settings className="w-4 h-4 text-orange-300" />
                        Lavarropas
                      </div>
                      <p className="text-sm font-bold mt-1">Rodamientos y bombas</p>
                    </div>
                  </div>
                </div>

                {/* Resumen rápido debajo */}
                <div className="mt-4 flex items-center justify-between text-xs text-slate-600 px-1">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                    Turnos disponibles hoy
                  </span>
                  <button
                    onClick={() => openServiceModal('Consulta rápida')}
                    className="font-bold text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    Reservar visita →
                  </button>
                </div>

                {/* Badge flotante "Técnicos Matriculados" */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 shadow-lg">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-[#1D4ED8]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#0F172A]">Técnicos Matriculados</p>
                    <p className="text-[11px] text-slate-500">Trabajos certificados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de confianza azul profundo */}
        <div className="bg-[#1D4ED8] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm font-semibold">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <Settings className="w-4 h-4 text-orange-300 shrink-0" />
                <span>Presupuestos en el día</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <MapPin className="w-4 h-4 text-orange-300 shrink-0" />
                <span>Cobertura en toda la zona</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <CreditCard className="w-4 h-4 text-orange-300 shrink-0" />
                <span>Hasta 3 cuotas sin interés</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <ShieldCheck className="w-4 h-4 text-orange-300 shrink-0" />
                <span>Garantía de 6 meses</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN NUESTROS SERVICIOS */}
      <section id="servicios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Asistencia Integral
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
              Nuestros Servicios
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Atención directa sin intermediarios. Elegí el tipo de asistencia que necesitás.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Cabecera visual de la tarjeta */}
                <div className="h-36 bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-100 relative p-5 flex items-center justify-between border-b border-slate-100">
                  <span className="px-2.5 py-1 rounded-md bg-white/90 text-[#1D4ED8] text-xs font-bold shadow-2xs">
                    {service.tag}
                  </span>
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-200/80 flex items-center justify-center text-[#1D4ED8] group-hover:scale-105 transition-transform">
                    {index === 0 && <Wrench className="w-8 h-8 text-[#F97316]" />}
                    {index === 1 && <ClipboardCheck className="w-8 h-8 text-[#1D4ED8]" />}
                    {index === 2 && <ThermometerSnowflake className="w-8 h-8 text-[#1D4ED8]" />}
                  </div>
                </div>

                {/* Contenido */}
                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Botón de acción */}
              <div className="px-6 pb-6 pt-1">
                {service.variant === 'whatsapp' ? (
                  <button
                    onClick={() => openServiceModal(service.defaultService)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#16A34A] hover:bg-green-700 text-white font-bold text-sm shadow-xs transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    {service.ctaText}
                  </button>
                ) : (
                  <button
                    onClick={() => openServiceModal(service.defaultService)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-sm shadow-xs transition-colors cursor-pointer"
                  >
                    {service.ctaText}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CATÁLOGO DE REPUESTOS ORIGINALES */}
      <section id="repuestos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {/* Encabezado y Filtros */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                Tienda Online • Venta Minorista y Gremio
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                Repuestos Originales
              </h2>
            </div>

            {/* Filtros de categoría y marca */}
            <div className="flex flex-wrap items-center gap-2">
              {['Todos', 'Lavarropas', 'Refrigeración', 'Ferretería'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1D4ED8] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}

              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Filtrar por marca"
                className="px-3 py-1.5 rounded-full text-xs font-bold bg-slate-50 border border-slate-200 text-slate-700 focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
              >
                <option value="Todas">Marca: Todas</option>
                <option value="Drean">Drean</option>
                <option value="Whirlpool">Whirlpool</option>
                <option value="Samsung">Samsung</option>
                <option value="Universal">Universal</option>
              </select>
            </div>
          </div>

          {/* Grilla de productos (4 columnas en escritorio) */}
          {filteredProducts.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-slate-600 font-semibold">
                No encontramos repuestos que coincidan con "{searchQuery}".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Todos');
                  setSelectedBrand('Todas');
                }}
                className="px-4 py-2 rounded-xl bg-blue-50 text-[#1D4ED8] text-sm font-bold hover:bg-blue-100 cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all p-4 flex flex-col justify-between"
                >
                  <div>
                    {/* Top: Badge y SKU copiable */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <button
                        onClick={() => copySku(product.sku)}
                        title="Copiar código SKU"
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-slate-500 hover:text-[#1D4ED8] bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200/80 cursor-pointer"
                      >
                        {product.sku}
                        {copiedSku === product.sku ? (
                          <Check className="w-3 h-3 text-[#16A34A]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>

                      {product.badge && (
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-50 text-[#1D4ED8]">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Imagen / Ilustración limpia */}
                    <div className="h-32 rounded-xl bg-[#F8FAFC] border border-slate-100 flex items-center justify-center my-2 group-hover:bg-blue-50/30 transition-colors">
                      <ProductIllustration type={product.iconType} />
                    </div>

                    {/* Título y compatibilidad */}
                    <div className="mt-3">
                      <span className="text-[11px] font-bold text-[#1D4ED8]">
                        {product.category} • {product.brand}
                      </span>
                      <h3 className="text-base font-extrabold text-[#0F172A] leading-snug mt-0.5 line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                        {product.compatibility}
                      </p>
                    </div>
                  </div>

                  {/* Precio, Stock y Botones */}
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xl font-extrabold text-[#0F172A] tabular-nums">
                        {formatARS(product.price)}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                        En stock
                      </span>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full py-2 px-3 rounded-xl border border-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                      >
                        Añadir al Carrito
                      </button>
                      <button
                        onClick={() => handleBuyNow(product)}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                      >
                        Comprar Ahora
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. CONTACTO RÁPIDO & UBICACIÓN */}
      <section id="contacto" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12">
          {/* Info de atención */}
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Atención Personalizada
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                Contacto Rápido
              </h2>
            </div>

            <div className="space-y-3 text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[#0F172A]">Atención de Lunes a Sábado de 8 a 20 hs</p>
                  <p className="text-xs text-slate-500">Mostrador de repuestos y coordinación de visitas</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-green-50 text-[#16A34A] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[#0F172A]">Urgencias por WhatsApp las 24 hs</p>
                  <p className="text-xs text-slate-500">Respuesta inmediata para comercios y hogares</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://maps.google.com/?q=Buenos+Aires+Argentina"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-sm transition-colors"
              >
                <MapPin className="w-4 h-4" />
                ¿Dónde estamos?
              </a>

              <button
                onClick={() => openServiceModal('Consulta de ubicación / repuesto')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#1D4ED8]" />
                Enviar mensaje directo
              </button>
            </div>
          </div>

          {/* Mapa estilizado de zona de cobertura */}
          <div className="lg:col-span-6 bg-slate-100 relative min-h-64 flex items-center justify-center p-6 overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-200">
            <svg viewBox="0 0 500 280" className="w-full h-full max-h-64 rounded-2xl bg-[#E2E8F0] shadow-inner">
              {/* Calles y avenidas estilizadas */}
              <path d="M0 60 L500 95" stroke="#FFFFFF" strokeWidth="8" />
              <path d="M0 190 L500 160" stroke="#FFFFFF" strokeWidth="10" />
              <path d="M120 0 L150 280" stroke="#FFFFFF" strokeWidth="8" />
              <path d="M340 0 L310 280" stroke="#FFFFFF" strokeWidth="10" />
              <path d="M40 250 L440 20" stroke="#CBD5E1" strokeWidth="4" strokeDasharray="8 6" />
              {/* Radio de cobertura */}
              <circle cx="250" cy="140" r="88" fill="#1D4ED8" fillOpacity="0.14" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="250" cy="140" r="42" fill="#1D4ED8" fillOpacity="0.22" />
              {/* Pin central */}
              <circle cx="250" cy="140" r="10" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="3" />
              <rect x="172" y="96" width="156" height="28" rx="8" fill="#0F172A" />
              <text x="250" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">
                Base MG Soluciones • Zona Norte/Oeste
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* 6. FOOTER OSCURO */}
      <footer className="bg-[#0F172A] text-slate-300 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
            {/* Marca */}
            <div className="space-y-3">
              <BrandLogo darkText={false} />
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                Servicio técnico matriculado y venta de repuestos originales para refrigeración, lavarropas y climatización.
              </p>
            </div>

            {/* Enlaces rápidos */}
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Enlaces de interés</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <a href="#servicios" className="hover:text-white transition-colors">
                    Servicios Técnicos
                  </a>
                </li>
                <li>
                  <a href="#repuestos" className="hover:text-white transition-colors">
                    Repuestos Originales
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="hover:text-white transition-colors">
                    Contacto y Cobertura
                  </a>
                </li>
              </ul>
            </div>

            {/* Medios de pago */}
            <div>
              <h4 className="text-sm font-bold text-white mb-3">Medios de pago aceptados</h4>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1.5 rounded-lg bg-[#009EE3]/20 border border-[#009EE3]/40 text-[#38BDF8] text-xs font-extrabold">
                  Mercado Pago
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs font-bold">
                  VISA
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-orange-400 text-xs font-bold">
                  Mastercard
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
                  Transferencia
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
            <p>© 2026 MG Soluciones. Todos los derechos reservados.</p>
            <p>Repuestos y Servicio Técnico en Argentina</p>
          </div>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <button
        onClick={() => openServiceModal('Consulta rápida desde la web')}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 pl-4 pr-3 py-2.5 rounded-full bg-white border border-slate-200 shadow-xl hover:scale-105 transition-transform cursor-pointer group"
        aria-label="Contactar por WhatsApp"
      >
        <span className="text-xs font-extrabold text-slate-800 group-hover:text-[#16A34A] transition-colors">
          ¿Necesitás un técnico?
        </span>
        <span className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm">
          <WhatsAppIcon className="w-5 h-5" />
        </span>
      </button>

      {/* --- DRAWER DEL CARRITO DE COMPRAS --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
            {/* Header Drawer */}
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="text-lg font-extrabold text-[#0F172A]">
                  Tu Carrito ({totalItems})
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lista de ítems */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {checkoutSuccess && (
                <div className="p-4 rounded-2xl bg-green-50 border border-green-200 text-green-900 space-y-1.5">
                  <div className="flex items-center gap-2 font-extrabold text-sm text-[#16A34A]">
                    <CheckCircle2 className="w-5 h-5" />
                    ¡Link de Mercado Pago generado!
                  </div>
                  <p className="text-xs text-green-800 leading-relaxed">
                    En producción este botón redirige al Checkout Pro de Mercado Pago con el total de{' '}
                    <strong>{formatARS(totalFinal)}</strong> y descuenta el stock automáticamente.
                  </p>
                </div>
              )}

              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <p className="text-slate-500 text-sm font-medium">
                    Tu carrito está vacío.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-4 py-2 rounded-xl bg-blue-50 text-[#1D4ED8] text-xs font-bold cursor-pointer"
                  >
                    Explorar repuestos
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-mono text-slate-500">{item.sku}</span>
                      <h4 className="text-sm font-bold text-[#0F172A] truncate">{item.name}</h4>
                      <p className="text-xs font-extrabold text-[#1D4ED8] mt-0.5">
                        {formatARS(item.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl p-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                        aria-label="Restar"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-extrabold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                        aria-label="Sumar"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}

              {/* Método de entrega */}
              {cart.length > 0 && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs font-bold text-slate-700">Método de entrega</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setDeliveryMethod('retiro')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        deliveryMethod === 'retiro'
                          ? 'border-[#1D4ED8] bg-blue-50/60'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                        <Store className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        Retiro en local
                      </div>
                      <p className="text-[11px] font-bold text-[#16A34A] mt-0.5">Gratis</p>
                    </button>

                    <button
                      onClick={() => setDeliveryMethod('envio')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        deliveryMethod === 'envio'
                          ? 'border-[#1D4ED8] bg-blue-50/60'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                        <Truck className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        Envío a domicilio
                      </div>
                      <p className="text-[11px] font-semibold text-slate-600 mt-0.5">
                        {formatARS(4500)}
                      </p>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Drawer: Totales y Botones de Pago */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="space-y-1 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal repuestos</span>
                    <span className="font-semibold">{formatARS(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Entrega</span>
                    <span className="font-semibold">
                      {shippingCost === 0 ? 'Gratis' : formatARS(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-[#0F172A] pt-1 border-t border-slate-200">
                    <span>Total</span>
                    <span>{formatARS(totalFinal)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setCheckoutSuccess(true)}
                  className="w-full py-3 px-4 rounded-xl bg-[#009EE3] hover:bg-[#0089C7] text-white font-extrabold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  Pagar con Mercado Pago
                </button>

                <a
                  href={getOrderWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#16A34A] hover:bg-green-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Enviar pedido por WhatsApp
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- MODAL DE SOLICITUD DE SERVICIO TÉCNICO / WHATSAPP --- */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-5 bg-[#1D4ED8] text-white flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold">Solicitar Servicio Técnico</h3>
                <p className="text-xs text-blue-100">
                  Completá los datos para enviarte presupuesto directo por WhatsApp
                </p>
              </div>
              <button
                onClick={() => setIsServiceModalOpen(false)}
                className="p-1.5 rounded-lg text-white/80 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tipo de servicio
                </label>
                <select
                  value={serviceForm.serviceType}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, serviceType: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium bg-slate-50 focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
                >
                  <option>Reparación urgente a domicilio</option>
                  <option>Mantenimiento preventivo y limpieza</option>
                  <option>Instalación de equipo nuevo</option>
                  <option>Urgencia 24hs</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Equipo
                  </label>
                  <select
                    value={serviceForm.appliance}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, appliance: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium bg-slate-50 focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
                  >
                    <option>Lavarropas</option>
                    <option>Heladera / Freezer</option>
                    <option>Aire Acondicionado</option>
                    <option>Secarropas / Lavavajillas</option>
                    <option>Microondas / Horno</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Marca
                  </label>
                  <input
                    type="text"
                    value={serviceForm.brand}
                    onChange={(e) =>
                      setServiceForm({ ...serviceForm, brand: e.target.value })
                    }
                    placeholder="Ej: Drean, Samsung..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Barrio o Localidad
                </label>
                <input
                  type="text"
                  value={serviceForm.zone}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, zone: e.target.value })
                  }
                  placeholder="Ej: Morón, Castelar, Ramos Mejía..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Describí brevemente la falla o necesidad
                </label>
                <textarea
                  rows={3}
                  value={serviceForm.problem}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, problem: e.target.value })
                  }
                  placeholder="Ej: No desagota el agua, tira error en pantalla o necesita carga de gas..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:border-[#1D4ED8] focus:outline-none resize-none"
                />
              </div>

              <a
                href={getServiceWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#16A34A] hover:bg-green-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Enviar consulta por WhatsApp
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL DE MI CUENTA (LOGIN / REGISTRO) --- */}
      {isAccountModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <BrandLogo />
              <button
                onClick={() => setIsAccountModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 text-xs font-bold">
              <button
                onClick={() => {
                  setAccountMode('login');
                  setAccountFeedback('');
                }}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  accountMode === 'login'
                    ? 'bg-white text-[#1D4ED8] shadow-2xs'
                    : 'text-slate-600'
                }`}
              >
                Iniciar Sesión
              </button>
              <button
                onClick={() => {
                  setAccountMode('register');
                  setAccountFeedback('');
                }}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  accountMode === 'register'
                    ? 'bg-white text-[#1D4ED8] shadow-2xs'
                    : 'text-slate-600'
                }`}
              >
                Crear Cuenta
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAccountFeedback(
                  accountMode === 'login'
                    ? '¡Bienvenido! Sesión iniciada correctamente (listo para conectar con Supabase Auth).'
                    : '¡Cuenta creada! Revisá tu correo para confirmar el registro.'
                );
              }}
              className="space-y-3.5"
            >
              {accountMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nombre completo o Empresa
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Martín González"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  required
                  placeholder="cliente@ejemplo.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Contraseña
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {accountFeedback && (
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs font-semibold text-[#1D4ED8]">
                  {accountFeedback}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#1D4ED8] hover:bg-blue-800 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
              >
                {accountMode === 'login' ? 'Ingresar' : 'Registrarme'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}