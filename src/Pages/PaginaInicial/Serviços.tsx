// components/Servicos.tsx
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code,
  IdCard,
  Cpu,
  Cloud,
  Laptop,
  Wallpaper,
  ArrowRight,
  type LucideIcon,
  Sparkles,

  Zap,
  Users,
  CheckCircle2,
  Rocket,
  Globe,
  Layers,
  Server,
  Palette,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useRef } from "react";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. DADOS ESTÁTICOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface Servico {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  features: string[];
  category: "development" | "infrastructure" | "design";
  tags: string[];
}

const SERVICES: Servico[] = [
  {
    icon: Code,
    title: "Desenvolvimento Web & Mobile",
    description: "Criação de aplicações modernas, rápidas e escaláveis que conectam sua empresa ao mundo digital.",
    gradient: "from-[#2B8CAE] to-[#1a6a8a]",
    features: ["React/Next.js", "Apps Mobile", "APIs RESTful"],
    category: "development",
    tags: ["Web", "Mobile", "API"]
  },
  {
    icon: IdCard,
    title: "Sistemas de Identificação",
    description: "Soluções inteligentes com QR codes e biometria para gestão de identidade e controle de acesso.",
    gradient: "from-[#F19209] to-[#c97a07]",
    features: ["QR Codes", "Biometria", "Controle de Acesso"],
    category: "development",
    tags: ["Identificação", "Segurança", "QR Code"]
  },
  {
    icon: Cpu,
    title: "Infraestrutura de TI",
    description: "A espinha dorsal tecnológica que garante disponibilidade, performance e segurança para sua empresa.",
    gradient: "from-[#6C63FF] to-[#4a42b3]",
    features: ["Servidores", "Redes", "Virtualização"],
    category: "infrastructure",
    tags: ["Infraestrutura", "Redes", "Servidores"]
  },
  {
    icon: Cloud,
    title: "Soluções em Nuvem",
    description: "Migração e gestão de serviços cloud para máxima flexibilidade, escalabilidade e redução de custos.",
    gradient: "from-[#00B4D8] to-[#0077B6]",
    features: ["AWS/Azure", "Backup", "Escalabilidade"],
    category: "infrastructure",
    tags: ["Cloud", "DevOps", "Migração"]
  },
  {
    icon: Laptop,
    title: "Consultoria & Suporte",
    description: "Acompanhamento especializado para otimizar processos, resolver problemas e impulsionar resultados.",
    gradient: "from-[#2B8CAE] to-[#1a6a8a]",
    features: ["Consultoria", "Suporte 24/7", "Otimização"],
    category: "infrastructure",
    tags: ["Consultoria", "Suporte", "Estratégia"]
  },
  {
    icon: Wallpaper,
    title: "Design & Identidade Visual",
    description: "Criação de experiências visuais memoráveis que comunicam a essência e os valores da sua marca.",
    gradient: "from-[#F19209] to-[#c97a07]",
    features: ["UI/UX", "Branding", "Design System"],
    category: "design",
    tags: ["Design", "Branding", "UI/UX"]
  }
];

const CATEGORIES = [
  { id: "all", label: "Todos", icon: Layers },
  { id: "development", label: "Desenvolvimento", icon: Code },
  { id: "infrastructure", label: "Infraestrutura", icon: Server },
  { id: "design", label: "Design", icon: Palette }
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES INTERNOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Floating Particles ──────────────────────────────────────────────────────
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 10
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#2B8CAE]/20"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
            opacity: [0, 0.5, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

// ─── Service Card ─────────────────────────────────────────────────────────────
const ServiceCard = ({
  service,
  index
}: {
  service: Servico;
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, #2B8CAE, #F19209, #6C63FF)`,
          filter: "blur(20px)",
          opacity: isHovered ? 0.3 : 0
        }}
      />

      {/* Card Content */}
      <div className="relative bg-white border border-gray-100 rounded-2xl p-8 transition-all duration-500 hover:border-transparent hover:shadow-2xl">
        {/* Icon with Gradient */}
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-linear-to-r from-[#2B8CAE]/10 to-[#F19209]/10 rounded-xl blur-md" />
          <div className={`relative w-16 h-16 rounded-xl bg-linear-to-r ${service.gradient} flex items-center justify-center shadow-lg`}>
            <Icon size={28} className="text-white" />
            {isHovered && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
              >
                <CheckCircle2 size={12} className="text-white" />
              </motion.div>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="mb-2 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#2B8CAE]">
          {service.title}
        </h3>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-gray-500">
          {service.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {service.features.map((feature, i) => (
            <span
              key={i}
              className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600 border border-gray-200/50"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {service.tags.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded bg-linear-to-r from-[#2B8CAE]/5 to-[#F19209]/5 text-gray-500"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Animated Border */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-[#2B8CAE] via-[#F19209] to-[#6C63FF]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          style={{ transformOrigin: "left" }}
        />

        {/* Arrow on Hover */}
        <motion.div
          className="absolute top-8 right-8 text-gray-300"
          animate={{
            x: isHovered ? 5 : 0,
            opacity: isHovered ? 1 : 0.3
          }}
          transition={{ duration: 0.3 }}
        >
          <ArrowRight size={20} className="text-[#2B8CAE]" />
        </motion.div>
      </div>
    </motion.div>
  );
};

// ─── Category Filter ──────────────────────────────────────────────────────────
const CategoryFilter = ({
  active,
  onChange
}: {
  active: string;
  onChange: (category: string) => void;
}) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-12">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isActive = active === cat.id;
        return (
          <motion.button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              isActive
                ? "bg-linear-to-r from-[#2B8CAE] to-[#237093] text-white shadow-md shadow-[#2B8CAE]/25"
                : "bg-white text-gray-600 hover:text-[#2B8CAE] hover:shadow-md border border-gray-200"
            }`}
          >
            <Icon size={16} />
            {cat.label}
          </motion.button>
        );
      })}
    </div>
  );
};

// ─── Stats Section ────────────────────────────────────────────────────────────
const ServiceStats = () => {
  const stats = [
    { icon: Rocket, value: "150+", label: "Projetos Entregues" },
    { icon: Users, value: "50+", label: "Clientes Satisfeitos" },
    { icon: Zap, value: "98%", label: "Satisfação" },
    { icon: Globe, value: "5+", label: "Anos de Experiência" }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 mt-16 md:grid-cols-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <Icon className="w-8 h-8 mx-auto mb-2 text-[#2B8CAE]" />
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

// ─── Animated Background ──────────────────────────────────────────────────────
const AnimatedBackground = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ y, opacity }}
    >
      <div className="absolute top-0 right-0 w-125 h-125 bg-linear-to-br from-[#2B8CAE]/5 to-[#F19209]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-100 h-100 bg-linear-to-tr from-[#6C63FF]/5 to-[#2B8CAE]/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-[#2B8CAE]/3 rounded-full blur-3xl" />
    </motion.div>
  );
};

// ─── Gradient Text ────────────────────────────────────────────────────────────
const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-[#2B8CAE] via-[#6C63FF] to-[#F19209] bg-clip-text text-transparent">
    {children}
  </span>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTE PRINCIPAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Servicos() {
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef<HTMLElement>(null);

  const filteredServices = SERVICES.filter(
    service => activeCategory === "all" || service.category === activeCategory
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-linear-to-b from-white via-gray-50/50 to-white sm:py-32"
    >
      {/* Animated Background */}
      <AnimatedBackground />
      <FloatingParticles />

      <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">

        {/* ─── Header ────────────────────────────────────────────────────── */}

        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/20 bg-[#2B8CAE]/5 backdrop-blur-sm mb-6"
          >
            <Sparkles size={14} className="text-[#2B8CAE]" />
            <span className="text-[#2B8CAE] text-xs font-medium tracking-wide">
              Serviços Premium
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl"
          >
            Soluções que
            <br />
            <GradientText>transformam negócios</GradientText>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-6 text-lg leading-relaxed text-gray-500"
          >
            Da infraestrutura ao design, entregamos soluções tecnológicas completas
            que impulsionam seu negócio para o próximo nível.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-px w-24 bg-linear-to-r from-transparent via-[#2B8CAE] to-transparent mx-auto mt-6"
          />
        </div>

        {/* ─── Category Filter ────────────────────────────────────────────── */}

        <CategoryFilter
          active={activeCategory}
          onChange={setActiveCategory}
        />

        {/* ─── Services Grid ──────────────────────────────────────────────── */}

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredServices.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </motion.div>

        {/* ─── Empty State ────────────────────────────────────────────────── */}

        {filteredServices.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-500">Nenhum serviço encontrado nesta categoria.</p>
          </motion.div>
        )}

        {/* ─── Stats ──────────────────────────────────────────────────────── */}

        <ServiceStats />

        {/* ─── CTA ────────────────────────────────────────────────────────── */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-1 rounded-2xl bg-linear-to-r from-[#2B8CAE]/20 via-[#F19209]/20 to-[#6C63FF]/20">
            <Link to="/solicitar-servico">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-[#2B8CAE] to-[#237093] text-white font-semibold rounded-xl shadow-xl shadow-[#2B8CAE]/30 hover:shadow-[#2B8CAE]/50 transition-all duration-300 text-base"
              >
                Solicitar orçamento
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </motion.button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Atendimento personalizado e suporte dedicado
          </p>
        </motion.div>
      </div>
    </section>
  );
}
