// pages/Home.tsx
import { motion, useScroll, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  Zap,
  HeartHandshake,
  TrendingUp,

  Shield,
  Code,
  Cloud,
  Smartphone,
  Rocket,
  Database,
  Globe,
  Bot,
  Target,
  Star,
  Users,
  Award,
  Clock,
  Sparkles,
  Layers,
  Gauge,
  Lock,
  Server,
  Github,
  Figma,
  Chrome,
  Apple,
  MoveRight,
  Send,
  Phone,
  Mail
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { useInView } from "react-intersection-observer";
import video from "../../assets/video1.mp4";
import videogif from "../../assets/codeGif.mp4";
import Servicos from "./Serviços";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface StatItem {
  icon: React.ElementType;
  value: string;
  label: string;
}

interface Differential {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

interface TechItem {
  icon: React.ElementType;
  label: string;
  color: string;
}

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
  rating: number;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const STATS: StatItem[] = [
  { icon: Users, value: "150+", label: "Clientes Ativos" },
  { icon: Code, value: "450+", label: "Projetos Entregues" },
  { icon: Award, value: "12", label: "Prêmios Recebidos" },
  { icon: Clock, value: "7+", label: "Anos de Experiência" },
];

const DIFFERENTIALS: Differential[] = [
  {
    icon: Zap,
    title: "Performance Extrema",
    description: "Soluções otimizadas para máxima velocidade e eficiência operacional.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Shield,
    title: "Segurança Total",
    description: "Proteção de dados com os mais rigorosos padrões de segurança.",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    icon: Rocket,
    title: "Inovação Contínua",
    description: "Sempre atualizados com as últimas tendências tecnológicas.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Target,
    title: "Resultados Mensuráveis",
    description: "ROI claro e mensurável em todas as soluções entregues.",
    gradient: "from-orange-500 to-amber-500"
  },
  {
    icon: HeartHandshake,
    title: "Suporte Dedicado",
    description: "Acompanhamento personalizado em todas as fases do projeto.",
    gradient: "from-red-500 to-rose-500"
  },
  {
    icon: TrendingUp,
    title: "Escalabilidade",
    description: "Soluções que crescem junto com seu negócio.",
    gradient: "from-indigo-500 to-blue-500"
  },
];

const TECH_STACK: TechItem[] = [
  { icon: Code, label: "React & Next.js", color: "#61DAFB" },
  { icon: Cloud, label: "Cloud Native", color: "#FF9900" },
  { icon: Database, label: "Big Data", color: "#4479A1" },
  { icon: Bot, label: "AI & ML", color: "#00D4FF" },
  { icon: Globe, label: "Web3", color: "#F6851B" },
  { icon: Server, label: "DevOps", color: "#E95420" },
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "João Silva",
    role: "CEO",
    company: "TechAngola",
    content: "A SOSOFT transformou completamente nossa operação digital. Aumentamos nossa eficiência em 300%.",
    image: "https://ui-avatars.com/api/?name=João+Silva&background=2B8CAE&color=fff",
    rating: 5
  },
  {
    name: "Maria Santos",
    role: "CTO",
    company: "InnovaLab",
    content: "A qualidade técnica e o suporte são excepcionais. Recomendo fortemente.",
    image: "https://ui-avatars.com/api/?name=Maria+Santos&background=2B8CAE&color=fff",
    rating: 5
  },
  {
    name: "Carlos Mendes",
    role: "Diretor de TI",
    company: "AngolaTech",
    content: "Soluções inovadoras que realmente fazem a diferença no dia a dia.",
    image: "https://ui-avatars.com/api/?name=Carlos+Mendes&background=2B8CAE&color=fff",
    rating: 5
  }
];

const FEATURES = [
  {
    icon: Gauge,
    title: "Alta Performance",
    description: "Otimizado para velocidade máxima",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Lock,
    title: "Segurança Avançada",
    description: "Proteção em todos os níveis",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    icon: Layers,
    title: "Arquitetura Moderna",
    description: "Escalável e robusta",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Experiência em qualquer dispositivo",
    gradient: "from-orange-500 to-amber-500"
  }
];

const TRUSTED_COMPANIES = [
  { name: "Google", icon: Chrome },
  { name: "Apple", icon: Apple },
  { name: "GitHub", icon: Github },
  { name: "Figma", icon: Figma },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Animated Number ──────────────────────────────────────────────────────────
const AnimatedNumber = ({ value, label, icon: Icon, delay = 0 }: StatItem & { delay?: number }) => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [count, setCount] = useState(0);

  const target = useMemo(() => parseInt(value.replace('+', '')), [value]);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group text-center"
    >
      <div className="relative inline-block mb-2">
        <div className="absolute inset-0 bg-[#2B8CAE]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center justify-center gap-2">
          <Icon size={24} className="text-[#2B8CAE]" />
          <span className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl tabular-nums">
            {inView ? count : 0}{value.includes('+') ? '+' : ''}
          </span>
        </div>
      </div>
      <p className="text-sm font-medium text-white/60">{label}</p>
    </motion.div>
  );
};

// ─── Gradient Text ────────────────────────────────────────────────────────────
const GradientText = ({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span className={`bg-gradient-to-r from-[#2B8CAE] via-[#6C63FF] to-[#F19209] bg-clip-text text-transparent ${className}`}>
    {children}
  </span>
);

// ─── Section Header ──────────────────────────────────────────────────────────
const SectionHeader = ({
  badge,
  title,
  highlight,
  description,
  align = "center"
}: {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  align?: "center" | "left";
}) => (
  <div className={`${align === "center" ? "text-center" : "text-left"} mb-16`}>
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/20 bg-[#2B8CAE]/5 backdrop-blur-sm mb-4"
    >
      <Sparkles size={14} className="text-[#2B8CAE]" />
      <span className="text-[#2B8CAE] text-xs font-medium tracking-wide uppercase">
        {badge}
      </span>
    </motion.div>

    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl lg:text-6xl"
    >
      {title}{" "}
      <GradientText>{highlight}</GradientText>
    </motion.h2>

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 }}
      className={`mt-4 text-lg leading-relaxed text-gray-500 max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
    >
      {description}
    </motion.p>
  </div>
);

// ─── Feature Card ─────────────────────────────────────────────────────────────
const FeatureCard = ({
  icon: Icon,
  title,
  description,
  gradient
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group p-6 bg-white border border-gray-100 rounded-2xl transition-all duration-300 hover:border-[#2B8CAE]/30 hover:shadow-xl hover:shadow-[#2B8CAE]/5"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${gradient} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
        <Icon size={20} className="text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>

      {isHovered && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 w-6 h-6 bg-[#2B8CAE] rounded-full flex items-center justify-center"
        >
          <CheckCircle size={14} className="text-white" />
        </motion.div>
      )}
    </motion.div>
  );
};

// ─── Tech Stack Item ──────────────────────────────────────────────────────────
const TechStackItem = ({ tech, index }: { tech: TechItem; index: number }) => {
  const Icon = tech.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col items-center gap-3 p-6 bg-white border border-gray-100 rounded-2xl hover:border-[#2B8CAE]/30 hover:shadow-lg transition-all duration-300"
    >
      <div
        className="p-3 rounded-xl transition-colors duration-300"
        style={{ backgroundColor: `${tech.color}15` }}
      >
        <Icon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" style={{ color: tech.color }} />
      </div>
      <span className="text-sm font-medium text-gray-700">{tech.label}</span>
    </motion.div>
  );
};

// ─── Testimonial Card ─────────────────────────────────────────────────────────
const TestimonialCard = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* Quote Icon */}
      <div className="absolute -top-3 -right-3 w-10 h-10 bg-[#2B8CAE]/10 rounded-full flex items-center justify-center">
        <span className="text-2xl text-[#2B8CAE]">"</span>
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      <p className="text-gray-600 leading-relaxed mb-6">{testimonial.content}</p>

      <div className="flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full"
        />
        <div>
          <p className="font-semibold text-gray-900">{testimonial.name}</p>
          <p className="text-sm text-gray-500">{testimonial.role} • {testimonial.company}</p>
        </div>
      </div>
    </motion.div>
  );
};

// ─── CTA Button ──────────────────────────────────────────────────────────────
const CTAButton = ({
  to,
  children,
  variant = "primary",
  icon: Icon = ArrowRight,
  className = ""
}: {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  icon?: React.ElementType;
  className?: string;
}) => {
  const variants = {
    primary: "bg-[#2B8CAE] text-white hover:bg-[#237093] shadow-lg shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/40",
    secondary: "bg-white text-gray-900 hover:bg-gray-50 border border-gray-200",
    outline: "border-2 border-[#2B8CAE] text-[#2B8CAE] hover:bg-[#2B8CAE] hover:text-white"
  };

  return (
    <Link to={to}>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`inline-flex items-center gap-2 px-6 py-3.5 font-semibold rounded-xl transition-all duration-300 ${variants[variant]} ${className}`}
      >
        {children}
        <Icon size={18} />
      </motion.button>
    </Link>
  );
};

// ─── Animated Background ──────────────────────────────────────────────────────
const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Orbs */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#2B8CAE]/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#6C63FF]/5 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#F19209]/5 rounded-full blur-3xl animate-pulse delay-2000" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #2B8CAE 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
    </div>
  );
};

// ─── Video Background Hero ────────────────────────────────────────────────────
const HeroVideoBackground = ({ src, onLoad }: { src: string; onLoad: () => void }) => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 object-cover w-full h-full"
        onLoadedData={onLoad}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
};

// ─── Mouse Follower ──────────────────────────────────────────────────────────
const MouseFollower = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };
    const hide = () => setIsVisible(false);

    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseleave', hide);

    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseleave', hide);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed z-50 pointer-events-none"
      animate={{
        x: position.x - 20,
        y: position.y - 20,
        opacity: 0.3
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.1
      }}
    >
      <div className="w-10 h-10 border-2 border-[#2B8CAE]/30 rounded-full" />
    </motion.div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. MAIN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden bg-white">
      <MouseFollower />

      {/* ─── Scroll Progress ────────────────────────────────────────────── */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-[#2B8CAE] origin-left"
        style={{ scaleX }}
      />

      {/* ─── HERO SECTION ────────────────────────────────────────────────── */}
      <section className="relative flex items-center min-h-screen overflow-hidden">
        <HeroVideoBackground src={video} onLoad={() => setIsVideoLoaded(true)} />

        {!isVideoLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a26] to-[#0d1f2d] animate-pulse" />
        )}

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl px-6 py-32 mx-auto sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 backdrop-blur-sm mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                🚀 Inovação e Tecnologia — Angola
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl text-white"
            >
              Construindo o
              <br />
              <GradientText className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
                futuro digital
              </GradientText>
              <br />
              de Angola
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-xl mt-6 text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              A SOSOFT é uma empresa de tecnologia que transforma ideias em soluções
              digitais inovadoras, conectando negócios ao futuro através de tecnologia
              de ponta e expertise local.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <CTAButton to="/servicos" variant="primary" icon={MoveRight}>
                Começar projeto
              </CTAButton>
              <CTAButton to="/sobre" variant="outline">
                Saiba mais
              </CTAButton>
            </motion.div>

            {/* Trusted Companies */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12"
            >
              <p className="text-xs font-medium tracking-widest text-white/40 uppercase mb-4">
                Confiado por empresas líderes
              </p>
              <div className="flex items-center gap-6 opacity-50">
                {TRUSTED_COMPANIES.map((company, i) => {
                  const Icon = company.icon;
                  return (
                    <motion.div
                      key={company.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.5 }}
                      transition={{ delay: 0.9 + i * 0.1 }}
                      className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors duration-300"
                    >
                      <Icon size={20} />
                      <span className="text-sm font-medium">{company.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
        >
          <span className="text-xs tracking-widest uppercase text-white/30">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ─── STATS SECTION ────────────────────────────────────────────────── */}
      <section className="relative py-16 bg-[#0d1f2d] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2B8CAE]/5 to-transparent" />
        <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat, index) => (
              <AnimatedNumber key={stat.label} {...stat} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES SECTION ────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge="Por que escolher a SOSOFT"
            title="Tecnologia que"
            highlight="impulsiona negócios"
            description="Combinamos expertise técnica, inovação e compromisso com resultados para oferecer soluções que transformam empresas."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIFFERENTIALS SECTION ───────────────────────────────────────── */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <AnimatedBackground />
        <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge="Vantagens Competitivas"
            title="Por que somos"
            highlight="diferentes"
            description="Nossa abordagem única combina tecnologia de ponta com entendimento profundo do mercado local."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIALS.map((d, index) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group p-8 bg-white border border-gray-100 rounded-2xl hover:border-[#2B8CAE]/30 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${d.gradient} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{d.title}</h3>
                  <p className="text-sm text-gray-500">{d.description}</p>
                  <div className="mt-4 h-px w-0 bg-[#2B8CAE] transition-all duration-300 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ────────────────────────────────────────────────────── */}
      <Servicos />

      {/* ─── TECH STACK ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge="Tecnologias"
            title="Nossa"
            highlight="Stack Tecnológica"
            description="Utilizamos as melhores e mais modernas tecnologias para entregar soluções de alta performance."
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TECH_STACK.map((tech, index) => (
              <TechStackItem key={tech.label} tech={tech} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── VIDEO SHOWCASE ──────────────────────────────────────────────── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge="Showcase"
            title="Tecnologia em"
            highlight="ação"
            description="Veja como construímos soluções inovadoras que fazem a diferença no dia a dia."
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden border border-gray-200 shadow-2xl rounded-2xl group"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="object-cover w-full h-80 sm:h-[450px]"
            >
              <source src={videogif} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ────────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge="Depoimentos"
            title="O que nossos"
            highlight="clientes dizem"
            description="A satisfação dos nossos clientes é a melhor prova da qualidade do nosso trabalho."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ────────────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden bg-[#0d1f2d]">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#2B8CAE]/10 rounded-full blur-3xl" />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#6C63FF]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#F19209]/10 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #2B8CAE 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}
          />
        </div>

        <div className="relative max-w-4xl px-4 mx-auto text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                Vamos construir juntos
              </span>
            </div>

            <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Pronto para transformar
              <br />
              seu <GradientText>negócio?</GradientText>
            </h2>

            <p className="max-w-xl mx-auto mb-10 text-base leading-relaxed text-gray-400">
              Entre em contacto e descubra como a SOSOFT pode elevar sua empresa
              ao próximo nível com soluções tecnológicas inovadoras.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTAButton to="/solicitar-servico" variant="primary" icon={Send}>
                Falar com especialista
              </CTAButton>
              <CTAButton to="/servicos" variant="outline" icon={ArrowRight}>
                Explorar serviços
              </CTAButton>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-center justify-center gap-4 mt-8 text-sm text-white/40 sm:flex-row">
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-[#2B8CAE]" />
                +244 942 031 240
              </span>
              <span className="hidden sm:block">•</span>
              <span className="flex items-center gap-2">
                <Mail size={14} className="text-[#2B8CAE]" />
                geral@sosoft.ao
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
