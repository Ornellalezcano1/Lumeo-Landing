'use client';

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Check, 
  ArrowRight, 
  Zap, 
  Shield, 
  Globe, 
  Star,
  Play,
  BarChart,
  Layers,
  Cpu,
  MousePointer2,
  Layout,
  Image as ImageIcon,
  Settings,
  MessageSquare,
  Plus,
  Clock,
  MoreVertical,
  Filter,
  Grid,
  List,
  Folder,
  FileVideo,
  FileImage,
  FileAudio
} from 'lucide-react';

/**
 * TIPOS Y DEFINICIONES
 */
type Language = 'en' | 'es';

interface KanbanCard {
  title: string;
  tag: string;
  tagColor: string;
  members: string[];
  urgent?: boolean;
}

interface KanbanColumn {
  title: string;
  color: string;
  cards: KanbanCard[];
}

interface ContentData {
  nav: string[];
  auth: { signIn: string; getStarted: string; trial: string; demo: string };
  hero: { badge: string; h1: string; h1_span: string; sub: string };
  features: { 
    badge: string; 
    title: string; 
    sub: string; 
    items: { title: string; description: string }[] 
  };
  showcase: {
    badge: string;
    title: string;
    sub: string;
    tabs: { label: string; desc: string }[];
  };
  testimonials: {
    title: string;
    sub: string;
    items: { text: string; role: string }[];
  };
  pricing: {
    badge: string;
    title: string;
    sub: string;
    plans: { name: string; desc: string; cta: string }[];
    features: string[][];
  };
  footer: {
    desc: string;
    subs: string;
    cols: { title: string; links: string[] }[];
    rights: string;
    legal: string[];
  };
}

const content: Record<Language, ContentData> = {
  en: {
    nav: ['Home', 'Features', 'Showcase', 'Testimonials', 'Pricing'],
    auth: { signIn: 'Sign In', getStarted: 'Get Started', trial: 'Start Free Trial', demo: 'Watch Demo' },
    hero: {
      badge: 'Lumeo 2.0 is now available',
      h1: 'Manage creativity',
      h1_span: 'without limits',
      sub: 'The all-in-one operating system for high-performance creative teams. Plan, collaborate, and deliver faster than ever before.'
    },
    features: {
      badge: 'Features',
      title: 'Everything you need to scale',
      sub: 'Powerful tools designed to help you manage your creative workflow without the chaos.',
      items: [
        { title: "Real-time Sync", description: "Changes reflect instantly across all devices. No more refreshing or file versions." },
        { title: "Smart Assets", description: "AI-powered tagging keeps your creative library organized without manual effort." },
        { title: "Military-grade Security", description: "Enterprise SSO, audit logs, and role-based permissions standard on all plans." },
        { title: "Global CDN", description: "Lightning fast asset delivery via our edge network spanning 200+ cities." },
        { title: "Version Control", description: "Branching and merging for creative files. Never lose a great idea again." },
        { title: "Custom Analytics", description: "Deep insights into team velocity, asset usage, and project bottlenecks." }
      ]
    },
    showcase: {
      badge: 'Product Showcase',
      title: 'Workflow that adapts to you',
      sub: 'Switch views instantly to match your creative process. From ideation to final render.',
      tabs: [
        { label: 'Project Management', desc: "Visualize your tasks with a drag-and-drop Kanban board designed specifically for high-velocity creative workflows." },
        { label: 'Video Timeline', desc: "Precise frame-accurate timeline editing with real-time collaboration markers and AI-assisted cuts." },
        { label: 'Asset Library', desc: "Centralized asset repository with auto-tagging, version history, and lightning fast global CDN previews." }
      ]
    },
    testimonials: {
      title: "Loved by the world's best creators",
      sub: "Join thousands of teams who have transformed how they work.",
      items: [
        { text: "Lumeo has completely transformed our workflow. We're delivering projects 3x faster than before and the clients love the new review portal.", role: "Creative Director @ Studio" },
        { text: "Finally, a tool that understands how creatives actually work. The version control for video files is an absolute game changer for us.", role: "Head of Post @ Motion" },
        { text: "The security features alone made the switch worth it. Being able to manage granular permissions for freelancers saved us so much headache.", role: "Ops Manager @ Agency" }
      ]
    },
    pricing: {
      badge: 'Pricing',
      title: "Simple, transparent pricing",
      sub: "No hidden fees. Cancel anytime. Start small and scale as you grow.",
      plans: [
        { name: "Starter", desc: "For individuals just getting started.", cta: "Get Started Free" },
        { name: "Pro", desc: "For growing teams and agencies.", cta: "Start 14-day Trial" },
        { name: "Business", desc: "For large organizations with security needs.", cta: "Contact Sales" }
      ],
      features: [
        ["1 Workspace", "2 GB Storage", "Basic Analytics", "Community Support"],
        ["5 Workspaces", "100 GB Storage", "Advanced Analytics", "Priority Support", "Client Guest Access"],
        ["Unlimited Workspaces", "Unlimited Storage", "SSO & Audit Logs", "Dedicated Manager", "Custom Contracts"]
      ]
    },
    footer: {
      desc: "Empowering creative teams to build the impossible. The operating system for the next generation of design.",
      subs: "Subscribe",
      cols: [
        { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog", "Docs"] },
        { title: "Company", links: ["About Us", "Careers", "Blog", "Contact", "Partners"] },
        { title: "Resources", links: ["Community", "Help Center", "Status", "Terms of Service"] },
        { title: "Social", links: ["Twitter", "GitHub", "Discord", "LinkedIn"] }
      ],
      rights: "© 2024 Lumeo Inc. All rights reserved.",
      legal: ["Privacy Policy", "Terms of Service"]
    }
  },
  es: {
    nav: ['Inicio', 'Características', 'Demo', 'Testimonios', 'Precios'],
    auth: { signIn: 'Ingresar', getStarted: 'Empezar', trial: 'Prueba Gratis', demo: 'Ver Demo' },
    hero: {
      badge: 'Lumeo 2.0 ya está disponible',
      h1: 'Gestiona tu creatividad',
      h1_span: 'sin límites',
      sub: 'El sistema operativo todo en uno para equipos creativos de alto rendimiento. Planifica, colabora y entrega más rápido que nunca.'
    },
    features: {
      badge: 'Características',
      title: 'Todo lo que necesitas para escalar',
      sub: 'Herramientas poderosas diseñadas para ayudarte a gestionar tu flujo de trabajo creativo sin el caos.',
      items: [
        { title: "Sincronización Real", description: "Los cambios se reflejan al instante en todos los dispositivos. Sin recargas ni versiones de archivos." },
        { title: "Assets Inteligentes", description: "Etiquetado con IA que mantiene tu biblioteca creativa organizada sin esfuerzo manual." },
        { title: "Seguridad Militar", description: "SSO empresarial, registros de auditoría y permisos basados en roles estándar en todos los planes." },
        { title: "CDN Global", description: "Entrega de assets ultrarrápida a través de nuestra red edge que abarca más de 200 ciudades." },
        { title: "Control de Versiones", description: "Ramas y fusiones para archivos creativos. Nunca pierdas una gran idea de nuevo." },
        { title: "Analíticas Personalizadas", description: "Insights profundos sobre la velocidad del equipo, uso de assets y cuellos de botella." }
      ]
    },
    showcase: {
      badge: 'Product Showcase',
      title: 'Un flujo que se adapta a ti',
      sub: 'Cambia de vista al instante para coincidir con tu proceso creativo. Desde la idea hasta el render final.',
      tabs: [
        { label: 'Gestión de Proyectos', desc: "Visualiza tus tareas con un tablero Kanban drag-and-drop diseñado para flujos creativos de alta velocidad." },
        { label: 'Línea de Tiempo de Video', desc: "Edición precisa cuadro a cuadro con marcadores de colaboración en tiempo real y cortes asistidos por IA." },
        { label: 'Biblioteca de Assets', desc: "Repositorio centralizado con auto-etiquetado, historial de versiones y previsualizaciones ultrarrápidas." }
      ]
    },
    testimonials: {
      title: "Amado por los mejores creadores",
      sub: "Únete a miles de equipos que han transformado su forma de trabajar.",
      items: [
        { text: "Lumeo ha transformado completamente nuestro flujo. Entregamos proyectos 3 veces más rápido y a los clientes les encanta el portal de revisión.", role: "Directora Creativa @ Studio" },
        { text: "Finalmente, una herramienta que entiende cómo trabajan los creativos. El control de versiones para video es un cambio total.", role: "Jefe de Post @ Motion" },
        { text: "Solo las funciones de seguridad hicieron que valiera la pena. Poder gestionar permisos granulares para freelancers nos ahorró muchos dolores de cabeza.", role: "Gerente de Ops @ Agency" }
      ]
    },
    pricing: {
      badge: 'Precios',
      title: "Precios simples y transparentes",
      sub: "Sin tarifas ocultas. Cancela cuando quieras. Empieza pequeño y escala a medida que creces.",
      plans: [
        { name: "Starter", desc: "Para individuos que recién comienzan.", cta: "Empezar Gratis" },
        { name: "Pro", desc: "Para equipos y agencias en crecimiento.", cta: "Prueba de 14 días" },
        { name: "Business", desc: "Para grandes organizaciones con necesidades de seguridad.", cta: "Contactar Ventas" }
      ],
      features: [
        ["1 Espacio de trabajo", "2 GB Almacenamiento", "Analíticas Básicas", "Soporte Comunitario"],
        ["5 Espacios de trabajo", "100 GB Almacenamiento", "Analíticas Avanzadas", "Soporte Prioritario", "Acceso de Invitados"],
        ["Espacios Ilimitados", "Almacenamiento Ilimitado", "SSO y Logs de Auditoría", "Gerente Dedicado", "Contratos Personalizados"]
      ]
    },
    footer: {
      desc: "Empoderando a los equipos creativos para construir lo imposible. El sistema operativo para la próxima generación de diseño.",
      subs: "Suscribirse",
      cols: [
        { title: "Producto", links: ["Características", "Integraciones", "Precios", "Cambios", "Documentación"] },
        { title: "Compañía", links: ["Sobre Nosotros", "Carreras", "Blog", "Contacto", "Partners"] },
        { title: "Recursos", links: ["Comunidad", "Centro de Ayuda", "Estado", "Términos de Servicio"] },
        { title: "Social", links: ["Twitter", "GitHub", "Discord", "LinkedIn"] }
      ],
      rights: "© 2024 Lumeo Inc. Todos los derechos reservados.",
      legal: ["Política de Privacidad", "Términos de Servicio"]
    }
  }
};

/**
 * UTILIDADES & ESTILOS GLOBALES
 */

const NoiseOverlay = () => (
  <div 
    className="fixed inset-0 z-[1] opacity-[0.03] pointer-events-none mix-blend-overlay"
    style={{ 
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
    }}
  />
);

/**
 * COMPONENTES UI
 */

const LumeoStar = ({ className = "w-6 h-6" }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <svg viewBox="0 0 100 100" className="w-full h-full fill-current" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 0 L61.8 38.2 L100 50 L61.8 61.8 L50 100 L38.2 61.8 L0 50 L38.2 38.2 Z" />
    </svg>
  </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'highlight';
  icon?: React.ElementType;
}

const Button = ({ children, variant = 'primary', className = '', icon: Icon, onClick, ...props }: ButtonProps) => {
  const baseStyles = "relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group cursor-pointer";
  
  const variants = {
    primary: "text-white bg-[#8a38f5] hover:bg-[#7a2fd9] shadow-[0_0_20px_-5px_rgba(138,56,245,0.6)] hover:shadow-[0_0_25px_-5px_rgba(138,56,245,0.8)] border border-white/10",
    secondary: "text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md",
    ghost: "text-gray-300 hover:text-white hover:bg-white/5",
    highlight: "text-white bg-[#DE00C0] hover:bg-[#c400a9] shadow-[0_0_20px_-5px_rgba(222,0,192,0.6)] hover:shadow-[0_0_25px_-5px_rgba(222,0,192,0.8)] border border-white/10"
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
      <span className="relative flex items-center gap-2">
        {children}
        {Icon && <Icon className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
      </span>
    </button>
  );
};

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle: string;
  align?: 'center' | 'left';
}

const SectionHeading = ({ badge, title, subtitle, align = 'center' }: SectionHeadingProps) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'} max-w-4xl mx-auto px-4 sm:px-0`}>
    {badge && (
      <div className={`inline-flex items-center px-3 py-1 rounded-full bg-[#8A38F5]/10 border border-[#8A38F5]/20 text-[#D8B4FE] text-xs font-bold uppercase tracking-wider mb-6 ${align === 'center' ? 'mx-auto' : ''}`}>
        <span className="w-2 h-2 rounded-full bg-[#DE00C0] mr-2 animate-pulse" />
        {badge}
      </div>
    )}
    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
      {title}
    </h2>
    <p className="text-base sm:text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
      {subtitle}
    </p>
  </div>
);

/**
 * SECCIONES
 */

const Header = ({ lang, setLang }: { lang: Language; setLang: React.Dispatch<React.SetStateAction<Language>> }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = content[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const toggleLang = () => setLang(l => l === 'en' ? 'es' : 'en');

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-3 shadow-2xl shadow-black/50' : 'bg-transparent py-5'}`}>
        <div className="w-full max-w-full px-6 lg:px-16">
          <div className="flex justify-between items-center">
            <div className="flex-1 flex justify-start">
               <a href="#home" className="flex items-center gap-2 group relative z-50">
                  <div className="relative w-8 h-8">
                    <LumeoStar className="w-8 h-8 relative z-10 transition-transform group-hover:rotate-90 duration-500" />
                  </div>
                  <span className="font-bold text-xl sm:text-2xl text-white tracking-tight">Lumeo</span>
               </a>
            </div>

            <nav className="hidden lg:flex items-center justify-center flex-1">
               <div className="bg-white/5 rounded-full px-2 p-1 border border-white/5 backdrop-blur-sm flex">
                  {t.nav.map((item, i) => (
                    <a 
                      key={i} 
                      href={`#${['home', 'features', 'showcase', 'testimonials', 'pricing'][i]}`} 
                      className="text-gray-300 hover:text-white px-5 py-2 rounded-full text-sm font-medium transition-all hover:bg-white/5 whitespace-nowrap"
                    >
                      {item}
                    </a>
                  ))}
               </div>
            </nav>

            <div className="flex-1 flex justify-end items-center gap-4 z-50">
              <button 
                onClick={toggleLang}
                className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors px-2 py-1 rounded-full hover:bg-white/5"
              >
                <Globe className="w-4 h-4" />
                <span>{lang.toUpperCase()}</span>
              </button>

              <a href="#" className="hidden lg:block text-sm font-medium text-gray-300 hover:text-white transition-colors whitespace-nowrap">{t.auth.signIn}</a>
              <Button variant="primary" className="hidden lg:inline-flex whitespace-nowrap" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>{t.auth.getStarted}</Button>
              
              <button 
                onClick={() => setIsOpen(true)}
                className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
              >
                <Menu />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[100] lg:hidden transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
         <div 
           className="absolute inset-0 bg-black/60 backdrop-blur-sm"
           onClick={() => setIsOpen(false)}
         />
         
         <div className={`absolute top-0 right-0 h-full w-[75%] max-w-sm bg-[#0a0a0a] border-l border-white/10 shadow-2xl p-6 transform transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="flex justify-between items-center mb-8">
               <div className="flex items-center gap-2">
                  <LumeoStar className="w-6 h-6" />
                  <span className="font-bold text-xl text-white">Lumeo</span>
               </div>
               <button 
                 onClick={() => setIsOpen(false)}
                 className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-full"
               >
                 <X className="w-5 h-5" />
               </button>
            </div>

            <nav className="flex flex-col gap-2 flex-1">
              {t.nav.map((item, i) => (
                <a
                  key={i}
                  href={`#${['home', 'features', 'showcase', 'testimonials', 'pricing'][i]}`}
                  className="text-lg font-medium text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/5 flex flex-col gap-4">
              <button 
                 onClick={toggleLang} 
                 className="flex items-center gap-2 text-gray-400 hover:text-white px-4 py-2"
              >
                 <Globe className="w-5 h-5" /> 
                 <span>Switch to {lang === 'en' ? 'Español' : 'English'}</span>
              </button>
              
              <a href="#" className="text-center text-gray-300 hover:text-white py-2 font-medium">{t.auth.signIn}</a>
              <Button variant="primary" className="w-full justify-center" onClick={() => { setIsOpen(false); document.getElementById('pricing')?.scrollIntoView(); }}>
                 {t.auth.trial}
              </Button>
            </div>
         </div>
      </div>
    </>
  );
};

const DemoModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-white/10 rounded-full text-white transition-colors backdrop-blur-sm border border-white/10"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a] relative group">
           <div className="absolute inset-0 bg-gradient-to-br from-[#8A38F5]/20 to-[#DE00C0]/20 opacity-50" />
           <div className="text-center z-10">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20 group-hover:scale-110 transition-transform duration-500 cursor-pointer">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Lumeo Walkthrough</h3>
              <p className="text-gray-400">This is a demo placeholder. The actual video would play here.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

const Hero = ({ lang }: { lang: Language }) => {
  const [showDemo, setShowDemo] = useState(false);
  const t = content[lang].hero;
  const btnT = content[lang].auth;

  return (
    <div id="home" className="relative pt-32 pb-20 sm:pt-48 sm:pb-32 overflow-hidden min-h-screen flex flex-col items-center justify-center">
      <DemoModal isOpen={showDemo} onClose={() => setShowDemo(false)} />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[20rem] h-[20rem] md:w-[50rem] md:h-[50rem] bg-[#552BB1] rounded-full blur-[80px] md:blur-[120px] mix-blend-screen opacity-30 md:opacity-60 animate-pulse duration-[4s]" />
        <div className="absolute top-[10%] right-[-10%] w-[20rem] h-[20rem] md:w-[40rem] md:h-[40rem] bg-[#DE00C0] rounded-full blur-[80px] md:blur-[120px] mix-blend-screen opacity-20 md:opacity-50 animate-pulse duration-[6s] delay-1000" />
        <div className="absolute bottom-[-20%] left-[20%] w-[30rem] h-[30rem] md:w-[60rem] md:h-[60rem] bg-[#8A38F5] rounded-full blur-[100px] md:blur-[160px] mix-blend-screen opacity-20 md:opacity-40" />
      </div>

      <div className="relative z-10 w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-sm font-medium mb-10 backdrop-blur-md shadow-lg shadow-purple-500/10 hover:bg-white/10 transition-colors cursor-default">
          <span className="flex h-2 w-2 relative mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DE00C0] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DE00C0]"></span>
          </span>
          {t.badge}
          <ArrowRight className="w-4 h-4 ml-2 text-gray-400" />
        </div>
        
        <h1 className="text-4xl sm:text-7xl md:text-8xl font-bold text-white tracking-tight mb-8 leading-[1.05]">
          {t.h1} <br className="hidden lg:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#bda1f7] via-[#DE00C0] to-[#8A38F5] animate-gradient-x">
            {t.h1_span}
          </span>
        </h1>
        
        <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-gray-300/90 mb-12 leading-relaxed font-light px-4">
          {t.sub}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-5 mb-24 px-6 sm:px-0">
          <Button 
            variant="primary" 
            icon={ArrowRight} 
            className="px-6 py-2.5 sm:!px-8 sm:!py-3 text-sm sm:!text-base w-full sm:w-auto"
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {btnT.trial}
          </Button>
          
          <Button 
            variant="secondary" 
            icon={Play} 
            className="px-6 py-2.5 sm:!px-8 sm:!py-3 text-sm sm:!text-base w-full sm:w-auto"
            onClick={() => setShowDemo(true)}
          >
            {btnT.demo}
          </Button>
        </div>

        <div className="w-full relative max-w-6xl mx-auto perspective-[2000px] group px-2 sm:px-0">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#8A38F5] to-[#DE00C0] rounded-2xl blur opacity-20 transition duration-1000"></div>
          
          <div className="relative rounded-xl bg-[#0a0a0a] border border-white/10 shadow-2xl overflow-hidden ring-1 ring-white/10 transform transition-transform duration-700">
            <div className="h-10 bg-[#1a1a1a] border-b border-white/5 flex items-center px-4 gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              </div>
              <div className="ml-4 flex-1 max-w-sm h-6 bg-[#000] rounded text-[10px] text-gray-500 flex items-center px-3 font-mono border border-white/5 truncate">
                lumeo.app/workspace/project-alpha
              </div>
            </div>

            <div className="aspect-[16/9] bg-[#050505] flex text-left relative overflow-hidden">
               <div className="w-14 sm:w-16 lg:w-64 border-r border-white/5 bg-[#0a0a0a] flex flex-col justify-between">
                  <div className="p-3 sm:p-4 space-y-6">
                     <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-[#8A38F5] rounded-lg flex items-center justify-center shrink-0">
                           <LumeoStar className="w-5 h-5 text-white"/>
                        </div>
                        <span className="font-semibold hidden lg:block text-sm">Lumeo</span>
                     </div>
                     <div className="space-y-1">
                        <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5 text-white cursor-pointer border border-white/5">
                           <Layout className="w-4 h-4" /> <span className="hidden lg:block text-xs font-medium">Dashboard</span>
                        </div>
                        <div className="flex items-center gap-3 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer transition-colors">
                           <ImageIcon className="w-4 h-4" /> <span className="hidden lg:block text-xs font-medium">Assets</span>
                        </div>
                        <div className="flex items-center gap-3 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer transition-colors">
                           <MessageSquare className="w-4 h-4" /> <span className="hidden lg:block text-xs font-medium">Comments</span>
                        </div>
                        <div className="flex items-center gap-3 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 cursor-pointer transition-colors">
                           <Settings className="w-4 h-4" /> <span className="hidden lg:block text-xs font-medium">Settings</span>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="flex-1 flex flex-col bg-[#050505] relative">
                  <div className="h-14 border-b border-white/5 flex items-center justify-between px-4 sm:px-6 bg-[#0a0a0a]/50 backdrop-blur-md">
                     <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400">
                        <span className="cursor-pointer hover:text-white transition-colors">Campaigns</span> 
                        <span className="text-gray-600">/</span> 
                        <span className="text-white font-medium truncate max-w-[80px] sm:max-w-none">Summer Launch</span>
                     </div>
                     <div className="flex items-center gap-2 sm:gap-4">
                        <div className="flex -space-x-2">
                           <div className="w-7 h-7 rounded-full bg-blue-600 border border-[#0a0a0a] flex items-center justify-center text-[10px] font-bold">SJ</div>
                           <div className="w-7 h-7 rounded-full bg-purple-600 border border-[#0a0a0a] flex items-center justify-center text-[10px] font-bold">MC</div>
                        </div>
                        <Button variant="primary" className="!py-1.5 !px-3 sm:!px-4 !text-xs !h-8">Share</Button>
                     </div>
                  </div>

                  <div className="flex-1 p-4 sm:p-8 relative flex items-center justify-center overflow-hidden bg-grid-white/[0.02]">
                     <div className="relative w-full max-w-2xl aspect-video rounded-lg border border-white/10 overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 to-black group/canvas">
                         <div className="absolute inset-0 flex items-center justify-center">
                             <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                 <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white/20 ml-1" />
                             </div>
                         </div>
                         
                         <div className="hidden sm:block absolute top-1/3 right-1/4 bg-white text-black p-3 rounded-xl shadow-xl transform translate-x-1/2 -translate-y-1/2 w-48 animate-in fade-in zoom-in slide-in-from-bottom-2 duration-700 delay-700 z-20">
                             <div className="flex justify-between items-start mb-1">
                                <div className="text-[10px] font-bold text-gray-500">Sarah M.</div>
                                <div className="text-[9px] text-gray-400">Just now</div>
                             </div>
                             <div className="text-xs font-medium leading-tight">Can we brighten this corner? It looks a bit dark.</div>
                             <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white transform rotate-45"></div>
                         </div>
                         
                         <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-[#DE00C0] rounded-full ring-4 ring-black/20 transform translate-x-1/2 -translate-y-1/2 z-10 shadow-lg"></div>
                     </div>

                     <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 bg-[#1a1a1a] border border-white/10 rounded-full px-4 sm:px-6 py-2 sm:py-3 flex items-center gap-4 sm:gap-6 shadow-2xl backdrop-blur-xl scale-90 sm:scale-100 origin-bottom">
                         <div className="flex items-center gap-3 sm:gap-4">
                            <Play className="w-4 h-4 text-white fill-current cursor-pointer hover:text-[#DE00C0] transition-colors" />
                            <div className="w-32 sm:w-64 h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer relative group/timeline">
                               <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/timeline:opacity-100 transition-opacity"></div>
                               <div className="w-1/3 h-full bg-[#8A38F5]"></div>
                            </div>
                            <span className="text-[10px] font-mono text-gray-400 w-20 text-right hidden sm:block">00:12 / 00:45</span>
                         </div>
                     </div>

                     <div className="absolute top-[45%] left-[65%] z-30 pointer-events-none animate-in fade-in duration-1000 delay-500">
                        <MousePointer2 className="w-5 h-5 text-white drop-shadow-md fill-[#8A38F5]" />
                        <div className="ml-4 px-2 py-1 bg-[#8A38F5] text-white text-[10px] font-bold rounded-md shadow-lg">Sarah</div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Features = ({ lang }: { lang: Language }) => {
  const t = content[lang].features;
  const features = [
    { ...t.items[0], icon: Zap, color: "from-[#8A38F5] to-[#DE00C0]" },
    { ...t.items[1], icon: Cpu, color: "from-[#DE00C0] to-[#FF0080]" },
    { ...t.items[2], icon: Shield, color: "from-[#552BB1] to-[#8A38F5]" },
    { ...t.items[3], icon: Globe, color: "from-[#8A38F5] to-[#4FACFE]" },
    { ...t.items[4], icon: Layers, color: "from-[#bda1f7] to-[#8A38F5]" },
    { ...t.items[5], icon: BarChart, color: "from-[#DE00C0] to-[#8A38F5]" }
  ];

  return (
    <div id="features" className="py-20 sm:py-32 relative">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading badge={t.badge} title={t.title} subtitle={t.sub} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="group relative p-5 sm:p-8 rounded-3xl bg-[#0f0f0f] border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-white/10 group-hover:bg-white/10 transition-colors relative z-10">
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 relative z-10">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-base relative z-10 group-hover:text-gray-300 transition-colors">
                {feature.description}
              </p>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductShowcase = ({ lang }: { lang: Language }) => {
  const [activeTab, setActiveTab] = useState(0);
  const t = content[lang].showcase;

  const tabs = [
    { id: 'kanban', label: t.tabs[0].label, desc: t.tabs[0].desc, icon: Layout },
    { id: 'timeline', label: t.tabs[1].label, desc: t.tabs[1].desc, icon: Play },
    { id: 'assets', label: t.tabs[2].label, desc: t.tabs[2].desc, icon: ImageIcon },
  ];

  const kanbanColumns: KanbanColumn[] = [
    {
      title: 'To Do',
      color: 'bg-gray-500',
      cards: [
        { title: 'Moodboard Research', tag: 'Concept', tagColor: 'text-pink-400 bg-pink-500/10 border-pink-500/20', members: ['SJ'] },
        { title: 'Sound Effects Selection', tag: 'Audio', tagColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20', members: ['MC'] }
      ]
    },
    {
      title: 'In Progress',
      color: 'bg-blue-500',
      cards: [
        { title: 'Hero Video Edit', tag: 'Video', tagColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20', members: ['SJ', 'MC'], urgent: true },
        { title: 'Social Banners', tag: 'Design', tagColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20', members: ['SJ'] }
      ]
    },
    {
      title: 'Review',
      color: 'bg-purple-500',
      cards: [
        { title: 'Landing Page Copy', tag: 'Copy', tagColor: 'text-green-400 bg-green-500/10 border-green-500/20', members: ['MC'] }
      ]
    }
  ];

  return (
    <div id="showcase" className="py-20 sm:py-32 relative bg-black/50">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading badge={t.badge} title={t.title} subtitle={t.sub} />

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
            <div className="w-full lg:w-1/3 flex flex-col gap-4 sm:gap-6 relative">
                <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-white/5 hidden lg:block" />
                
                <div className="flex flex-col gap-4">
                  {tabs.map((tab, index) => (
                      <button
                          key={tab.id}
                          onClick={() => setActiveTab(index)}
                          className={`text-left relative pl-0 lg:pl-4 group outline-none transition-all duration-500`}
                      >
                          <div className={`p-3 sm:p-6 rounded-2xl border transition-all duration-500 ${
                              activeTab === index
                              ? 'bg-[#1a1a1a]/80 border-[#8A38F5]/50 shadow-[0_0_30px_-10px_rgba(138,56,245,0.15)] backdrop-blur-xl lg:translate-x-2'
                              : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/5'
                          }`}>
                              <div className="flex items-center gap-4 mb-3">
                                  <div className={`p-2 sm:p-2.5 rounded-xl transition-all duration-500 ${activeTab === index ? 'bg-[#8A38F5] text-white shadow-lg shadow-[#8A38F5]/30' : 'bg-white/5 text-gray-400 group-hover:text-white group-hover:bg-white/10'}`}>
                                      <tab.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                                  </div>
                                  <span className={`text-base sm:text-lg font-bold transition-colors ${activeTab === index ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{tab.label}</span>
                              </div>
                              <div className={`overflow-hidden transition-all duration-500 ${activeTab === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 lg:max-h-40 lg:opacity-100'}`}>
                                  <p className={`text-sm leading-relaxed ${activeTab === index ? 'text-gray-300' : 'text-gray-500'}`}>
                                      {tab.desc}
                                  </p>
                              </div>
                          </div>
                      </button>
                  ))}
                </div>
            </div>

            <div className="w-full lg:w-2/3 perspective-[1000px]">
                <div className="relative rounded-xl bg-[#0a0a0a] border border-white/10 shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] overflow-hidden aspect-[16/10] ring-1 ring-white/5 transition-all duration-700 transform md:hover:rotate-x-1 md:hover:scale-[1.01]">
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent opacity-50 pointer-events-none z-20" />
                    
                    <div className="h-8 sm:h-10 bg-[#141414] border-b border-white/5 flex items-center px-3 sm:px-4 gap-3 relative z-10 justify-between">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]/50" />
                            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50" />
                            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]/50" />
                        </div>
                        
                        <div className="flex items-center gap-4">
                           <div className="flex -space-x-1">
                              <div className="w-5 h-5 rounded-full bg-blue-600 border border-[#141414] flex items-center justify-center text-[8px]">SJ</div>
                              <div className="w-5 h-5 rounded-full bg-purple-600 border border-[#141414] flex items-center justify-center text-[8px]">MC</div>
                           </div>
                           <div className="h-4 w-px bg-white/10"></div>
                           <Layout className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                    </div>

                    <div className="relative h-full bg-[#050505] p-3 sm:p-6 overflow-hidden">
                        {activeTab === 0 && (
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 h-full animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-y-auto sm:overflow-visible custom-scrollbar">
                                 {kanbanColumns.map((col, i) => (
                                     <div key={i} className={`flex flex-col gap-3 h-full ${i > 0 ? 'hidden sm:flex' : 'flex'}`}>
                                         <div className="flex justify-between items-center px-1 mb-1">
                                            <div className="flex items-center gap-2">
                                              <div className={`w-1.5 h-1.5 rounded-full ${col.color}`} />
                                              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{col.title}</div>
                                            </div>
                                            <MoreVertical className="w-3 h-3 text-gray-600" />
                                         </div>
                                         
                                         {col.cards.map((card, cardIndex) => (
                                            <div key={cardIndex} className="bg-[#111] p-3 rounded-lg border border-white/5 hover:border-[#8A38F5]/30 transition-all shadow-sm group cursor-pointer">
                                                <div className="flex gap-2 mb-2">
                                                   <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium border ${card.tagColor}`}>{card.tag}</span>
                                                   {card.urgent && <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-red-500/10 text-red-400 border border-red-500/20">Urgent</span>}
                                                </div>
                                                <div className="text-xs font-medium text-gray-200 mb-2">
                                                  {card.title}
                                                </div>
                                                
                                                {col.title === 'In Progress' && (
                                                  <div className="h-1 w-full bg-gray-800 rounded-full mb-3 overflow-hidden">
                                                      <div className="h-full bg-[#8A38F5]" style={{ width: '60%' }}></div>
                                                  </div>
                                                )}

                                                <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5">
                                                   <div className="flex -space-x-1.5">
                                                      {card.members.map((m, mi) => (
                                                        <div key={mi} className={`h-4 w-4 rounded-full ring-2 ring-[#111] flex items-center justify-center text-[8px] ${m === 'SJ' ? 'bg-blue-600' : 'bg-purple-600'}`}>{m}</div>
                                                      ))}
                                                   </div>
                                                   <div className="flex items-center gap-1 text-gray-500 text-[10px]">
                                                      <MessageSquare className="w-3 h-3" />
                                                      <span>{2 + cardIndex}</span>
                                                   </div>
                                                </div>
                                            </div>
                                         ))}
                                     </div>
                                 ))}
                                 <div className="sm:hidden text-center text-[10px] text-gray-600 mt-2">
                                    + 2 other columns hidden
                                 </div>
                             </div>
                        )}

                        {activeTab === 1 && (
                             <div className="flex flex-col h-full gap-0 animate-in fade-in zoom-in-95 duration-500">
                                 <div className="flex-1 bg-[#000] rounded-lg border border-white/5 relative overflow-hidden group mb-4">
                                      <div className="absolute inset-0 flex items-center justify-center">
                                          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-10">
                                            <div className="border-r border-white"></div>
                                            <div className="border-r border-white"></div>
                                            <div></div>
                                            <div className="border-t border-white col-span-3"></div>
                                            <div className="border-t border-white col-span-3"></div>
                                          </div>
                                          <Play className="w-12 h-12 text-white/10 fill-current group-hover:text-[#DE00C0] transition-colors duration-500 z-10" />
                                      </div>
                                      <div className="absolute bottom-4 left-4 text-xs font-mono text-white/50">00:04:12 / 00:10:00</div>
                                 </div>

                                 <div className="h-8 bg-[#111] border border-white/5 border-b-0 rounded-t-lg flex items-center px-3 justify-between">
                                    <div className="flex gap-3 text-gray-400">
                                      <Play className="w-3 h-3 fill-current text-white" />
                                      <Clock className="w-3 h-3" />
                                    </div>
                                    <div className="flex gap-2">
                                       <div className="w-20 h-1 bg-white/10 rounded-full mt-1"></div>
                                    </div>
                                 </div>

                                 <div className="h-32 bg-[#111] border border-white/5 rounded-b-lg relative overflow-hidden flex flex-col">
                                     <div className="h-6 border-b border-white/5 flex items-end px-2 gap-10 text-[8px] text-gray-500 font-mono">
                                       <span>00:00</span><span>00:15</span><span>00:30</span><span>00:45</span><span>01:00</span>
                                     </div>

                                     <div className="absolute top-0 bottom-0 left-[35%] w-px bg-red-500 z-20">
                                        <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-red-500 rounded-full border-2 border-[#111]" />
                                     </div>

                                     <div className="flex-1 flex flex-col justify-center gap-1 p-1">
                                         <div className="h-8 bg-[#0a0a0a] rounded border border-white/5 flex items-center relative group/track">
                                            <div className="w-8 h-full border-r border-white/5 bg-[#161616] flex items-center justify-center text-[8px] text-gray-500 z-10">V1</div>
                                            <div className="absolute top-1 bottom-1 left-10 w-24 bg-blue-600/30 border border-blue-500/50 rounded flex items-center justify-center overflow-hidden">
                                               <div className="flex gap-0.5 opacity-20"><ImageIcon className="w-3 h-3"/><ImageIcon className="w-3 h-3"/></div>
                                            </div>
                                            <div className="absolute top-1 bottom-1 left-36 w-32 bg-purple-600/30 border border-purple-500/50 rounded"></div>
                                         </div>
                                         
                                         <div className="h-8 bg-[#0a0a0a] rounded border border-white/5 flex items-center relative">
                                            <div className="w-8 h-full border-r border-white/5 bg-[#161616] flex items-center justify-center text-[8px] text-gray-500 z-10">A1</div>
                                            <div className="absolute top-1 bottom-1 left-10 w-56 bg-green-600/30 border border-green-500/50 rounded flex items-center">
                                                <div className="flex items-center gap-0.5 w-full px-1 h-full opacity-40">
                                                  {[...Array(20)].map((_,j) => <div key={j} className="w-full bg-green-400" style={{ height: `${Math.max(10, (j * 17) % 100)}%`}}></div>)}
                                                </div>
                                            </div>
                                         </div>
                                     </div>
                                 </div>
                             </div>
                        )}

                        {activeTab === 2 && (
                             <div className="h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-500">
                                 <div className="flex justify-between items-center mb-4">
                                     <div className="flex gap-2">
                                         <button className="px-3 py-1.5 rounded-md bg-[#8A38F5] text-white text-[10px] font-medium flex items-center gap-1">
                                            <Plus className="w-3 h-3" /> <span className="hidden sm:inline">Upload</span>
                                         </button>
                                         <div className="h-full w-px bg-white/10 mx-1"></div>
                                         <div className="flex bg-[#111] rounded-md border border-white/5 p-0.5">
                                            <div className="p-1 rounded bg-white/10"><Grid className="w-3 h-3 text-white" /></div>
                                            <div className="p-1 rounded text-gray-500"><List className="w-3 h-3" /></div>
                                         </div>
                                     </div>
                                     
                                     <div className="relative">
                                         <Filter className="w-3 h-3 text-gray-400 absolute left-2 top-2" />
                                         <input type="text" placeholder="Search..." className="bg-[#111] border border-white/10 rounded-full pl-7 pr-3 py-1 text-[10px] text-gray-300 w-24 sm:w-32 focus:outline-none focus:border-[#8A38F5]" />
                                     </div>
                                 </div>
                                 
                                 <div className="flex items-center gap-2 text-[10px] text-gray-400 mb-4 pb-2 border-b border-white/5 overflow-x-auto whitespace-nowrap">
                                     <span className="hover:text-white cursor-pointer">Library</span>
                                     <ArrowRight className="w-3 h-3 text-gray-600" />
                                     <span className="text-white font-medium">Campaign Assets</span>
                                 </div>

                                 <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 overflow-y-auto pr-2 custom-scrollbar flex-1 min-h-0">
                                     <div className="aspect-square bg-[#111] rounded-lg border border-white/5 flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-white/5 hover:border-white/10 transition-all">
                                         <Folder className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500 fill-blue-500/20" />
                                         <span className="text-[9px] text-gray-400 group-hover:text-white">Raw Footage</span>
                                     </div>

                                     {[
                                       { type: 'img', name: 'Hero_BG.jpg', size: '2.4 MB' },
                                       { type: 'vid', name: 'Intro_v3.mp4', size: '145 MB' },
                                       { type: 'img', name: 'Logo_White.png', size: '45 KB' },
                                       { type: 'aud', name: 'Voiceover.wav', size: '12 MB' },
                                       { type: 'vid', name: 'Social_Cut.mp4', size: '24 MB' },
                                       { type: 'img', name: 'Banner_Ad.jpg', size: '1.1 MB' },
                                       { type: 'doc', name: 'Script_Final.pdf', size: '500 KB' }
                                     ].map((file, i) => (
                                         <div key={i} className="aspect-square bg-[#111] rounded-lg border border-white/5 relative group cursor-pointer hover:bg-white/5 hover:border-[#8A38F5]/30 transition-all overflow-hidden">
                                             <div className="absolute inset-0 flex flex-col items-center justify-center p-2 pb-6">
                                                {file.type === 'img' ? <FileImage className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" /> :
                                                 file.type === 'vid' ? <FileVideo className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" /> :
                                                 file.type === 'aud' ? <FileAudio className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" /> :
                                                 <Layout className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />}
                                             </div>
                                             
                                             <div className="absolute bottom-0 left-0 right-0 bg-[#0a0a0a]/90 backdrop-blur-sm p-2 border-t border-white/5 group-hover:border-[#8A38F5]/20">
                                                <div className="text-[9px] font-medium text-gray-300 truncate">{file.name}</div>
                                                <div className="hidden sm:block text-[8px] text-gray-600">{file.size}</div>
                                             </div>

                                             <div className="absolute top-2 right-2 w-3 h-3 rounded-full border border-white/20 group-hover:border-[#8A38F5] group-hover:bg-[#8A38F5]/20 transition-colors"></div>
                                         </div>
                                     ))}
                                 </div>
                             </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials = ({ lang }: { lang: Language }) => {
  const t = content[lang].testimonials;
  const authors = [
    { name: "Sarah Jenkins", initials: "SJ", gradient: "from-[#DE00C0] to-[#8A38F5]" },
    { name: "Mike Chen", initials: "MC", gradient: "from-[#8A38F5] to-[#552BB1]" },
    { name: "Alex Rivera", initials: "AR", gradient: "from-[#552BB1] to-[#DE00C0]" }
  ];

  return (
    <div id="testimonials" className="py-20 sm:py-32 relative overflow-hidden bg-[#050505]">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-[#1D005D]/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading 
          title={t.title}
          subtitle={t.sub}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {t.items.map((item, i) => (
            <div key={i} className="flex flex-col h-full bg-white/[0.03] backdrop-blur-xl p-5 sm:p-10 rounded-3xl border border-white/5 hover:border-white/10 transition-colors relative">
              <div className="absolute top-8 right-8 text-white/10">
                 <LumeoStar className="w-8 h-8 sm:w-12 sm:h-12" />
              </div>
              
              <div className="flex text-[#FFD700] mb-6 sm:mb-8 gap-1">
                {[...Array(5)].map((_, idx) => <Star key={idx} className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />)}
              </div>
              
              <p className="text-gray-300 mb-6 sm:mb-8 text-sm sm:text-lg leading-relaxed flex-1">
                &quot;{item.text}&quot;
              </p>
              
              <div className="flex items-center pt-8 border-t border-white/5">
                <div className={`h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gradient-to-br ${authors[i].gradient} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {authors[i].initials}
                </div>
                <div className="ml-3">
                  <p className="text-sm sm:text-base font-bold text-white">{authors[i].name}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Pricing = ({ lang }: { lang: Language }) => {
  const t = content[lang].pricing;
  const plans = [
    { ...t.plans[0], price: "0", popular: false, features: t.features[0] },
    { ...t.plans[1], price: "29", popular: true, features: t.features[1] },
    { ...t.plans[2], price: "99", popular: false, features: t.features[2] }
  ];

  return (
    <div id="pricing" className="py-20 sm:py-32 relative">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading badge={t.badge} title={t.title} subtitle={t.sub} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-[2rem] p-5 sm:p-10 flex flex-col transition-all duration-300 ${
                plan.popular 
                  ? 'bg-[#150a26] border-[#8A38F5]/50 ring-1 ring-[#8A38F5]/30 shadow-2xl shadow-[#8A38F5]/10 scale-100 lg:scale-105 z-10' 
                  : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]'
              } border`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full text-xs font-bold bg-[#8A38F5] text-white uppercase tracking-wider shadow-lg shadow-[#8A38F5]/40 flex items-center gap-2">
                  <Star className="w-3 h-3 fill-current" /> Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm h-10">{plan.desc}</p>
              </div>

              <div className="mb-8 flex items-baseline">
                <span className="text-4xl sm:text-5xl font-bold text-white tracking-tight">${plan.price}</span>
                <span className="text-gray-500 ml-2">/mo</span>
              </div>

              <div className="flex-1 mb-8">
                <ul className="space-y-4">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start text-sm">
                      <div className={`p-0.5 rounded-full mr-3 ${plan.popular ? 'bg-[#8A38F5] text-white' : 'bg-white/10 text-gray-400'}`}>
                         <Check className="w-3 h-3" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                variant={plan.popular ? 'primary' : 'secondary'} 
                className="w-full"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Footer = ({ lang }: { lang: Language }) => {
  const t = content[lang].footer;

  return (
    <footer className="bg-[#020202] border-t border-white/5 pt-12 pb-10">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 relative">
                <LumeoStar className="w-6 h-6" />
              </div>
              <span className="font-bold text-2xl text-white">Lumeo</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-sm">
              {t.desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8A38F5]/50 w-full sm:max-w-[200px]"
                />
                <Button variant="secondary" className="!px-4 !py-2 text-xs w-full sm:w-auto">{t.subs}</Button>
            </div>
          </div>
          
          {t.cols.map((column, idx) => (
            <div key={idx} className="col-span-1">
              <h4 className="text-white font-semibold mb-6 text-sm tracking-wide">{column.title}</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#DE00C0] transition-colors duration-200 block">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>{t.rights}</p>
          <div className="flex gap-6">
             {t.legal.map(l => <a key={l} href="#" className="hover:text-gray-400">{l}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#DE00C0]/30 selection:text-white">
      <NoiseOverlay />
      <Header lang={lang} setLang={setLang} />
      <main className="relative z-10">
        <Hero lang={lang} />
        <Features lang={lang} />
        <ProductShowcase lang={lang} />
        <Testimonials lang={lang} />
        <Pricing lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}