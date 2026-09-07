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
// "accent" alterna entre as duas cores da marca — mantém o visual consistente
// em vez de uma cor diferente por card.

interface Servico {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: "primary" | "secondary";
  features: string[];
  category: "development" | "infrastructure" | "design";
  tags: string[];
}

const SERVICES: Servico[] = [
  {
    icon: Code,
    title: "Desenvolvimento Web & Mobile",
    description: "Criação de aplicações modernas, rápidas e escaláveis que conectam sua empresa ao mundo digital.",
    accent: "primary",
    features: ["React/Next.js", "Apps Mobile", "APIs RESTful"],
    category: "development",
    tags: ["Web", "Mobile", "API"]
  },
  {
    icon: IdCard,
    title: "Sistemas de Identificação",
    description: "Soluções inteligentes com QR codes e biometria para gestão de identidade e controle de acesso.",
    accent: "secondary",
    features: ["QR Codes", "Biometria", "Controle de Acesso"],
    category: "development",
    tags: ["Identificação", "Segurança", "QR Code"]
  },
  {
    icon: Cpu,
    title: "Infraestrutura de TI",
    description: "A espinha dorsal tecnológica que garante disponibilidade, performance e segurança para sua empresa.",
    accent: "primary",
    features: ["Servidores", "Redes", "Virtualização"],
    category: "infrastructure",
    tags: ["Infraestrutura", "Redes", "Servidores"]
  },
  {
    icon: Cloud,
    title: "Soluções em Nuvem",
    description: "Migração e gestão de serviços cloud para máxima flexibilidade, escalabilidade e redução de custos.",
    accent: "secondary",
    features: ["AWS/Azure", "Backup", "Escalabilidade"],
    category: "infrastructure",
    tags: ["Cloud", "DevOps", "Migração"]
  },
  {
    icon: Laptop,
    title: "Consultoria & Suporte",
    description: "Acompanhamento especializado para otimizar processos, resolver problemas e impulsionar resultados.",
    accent: "primary",
    features: ["Consultoria", "Suporte 24/7", "Otimização"],
    category: "infrastructure",
    tags: ["Consultoria", "Suporte", "Estratégia"]
  },
  {
    icon: Wallpaper,
    title: "Design & Identidade Visual",
    description: "Criação de experiências visuais memoráveis que comunicam a essência e os valores da sua marca.",
    accent: "secondary",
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

// Classes utilitárias por "accent" — só dois casos, fáceis de manter
const ACCENT_CLASSES = {
  primary: {
    tile: "bg-primary",
    text: "text-primary",
    border: "hover:border-primary/30",
    bar: "bg-primary",
  },
  secondary: {
    tile: "bg-[var(--sosoft-secondary)]",
    text: "text-[var(--sosoft-secondary)]",
    border: "hover:border-[var(--sosoft-secondary)]/30",
    bar: "bg-[var(--sosoft-secondary)]",
  },
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES INTERNOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Service Card ─────────────────────────────────────────────────────────────
const ServiceCard = ({ service, index }: { service: Servico; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = service.icon;
  const accent = ACCENT_CLASSES[service.accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`relative bg-card border border-border rounded-2xl p-8 transition-all duration-300 ${accent.border} hover:shadow-xl`}
    >
      {/* Ícone */}
      <div className="relative mb-6">
        <div className={`relative w-14 h-14 rounded-xl ${accent.tile} flex items-center justify-center`}>
          <Icon size={24} className="text-white" />
          {isHovered && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute flex items-center justify-center w-5 h-5 bg-green-500 rounded-full -top-1 -right-1"
            >
              <CheckCircle2 size={12} className="text-white" />
            </motion.div>
          )}
        </div>
      </div>

      <h3 className={`mb-2 text-lg font-bold text-foreground transition-colors duration-300 group-hover:${accent.text}`}>
        {service.title}
      </h3>

      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
        {service.description}
      </p>

      {/* Features */}
      <div className="flex flex-wrap gap-2 mb-4">
        {service.features.map((feature, i) => (
          <span
            key={i}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground"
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
            className="px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded text-muted-foreground/70"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Barra inferior animada */}
      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl ${accent.bar}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformOrigin: "left" }}
      />

      {/* Seta no hover */}
      <motion.div
        className={`absolute top-8 right-8 ${accent.text}`}
        animate={{ x: isHovered ? 4 : 0, opacity: isHovered ? 1 : 0.25 }}
        transition={{ duration: 0.25 }}
      >
        <ArrowRight size={20} />
      </motion.div>
    </motion.div>
  );
};

// ─── Category Filter ──────────────────────────────────────────────────────────
const CategoryFilter = ({ active, onChange }: { active: string; onChange: (category: string) => void }) => (
  <div className="flex flex-wrap justify-center gap-2 mb-12">
    {CATEGORIES.map((cat) => {
      const Icon = cat.icon;
      const isActive = active === cat.id;
      return (
        <motion.button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
            isActive
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-card text-muted-foreground border border-border hover:text-primary"
          }`}
        >
          <Icon size={16} />
          {cat.label}
        </motion.button>
      );
    })}
  </div>
);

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
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="p-6 text-center transition-shadow duration-300 border bg-card rounded-2xl border-border hover:shadow-md"
          >
            <Icon className="w-7 h-7 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

// ─── Background sutil — um único orbe por lado, sem exagero ──────────────────
const AnimatedBackground = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <motion.div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ y }}>
      <div className="absolute top-0 right-0 rounded-full w-100 h-100 bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 rounded-full w-80 h-80 bg-(--sosoft-secondary)/5 blur-3xl" />
    </motion.div>
  );
};

// ─── Gradient Text — só as duas cores da marca ───────────────────────────────
const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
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
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-background sm:py-32">
      <AnimatedBackground />

      <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
        {/* ─── Header ────────────────────────────────────────────────────── */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-primary">
              Serviços Premium
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-foreground sm:text-5xl md:text-6xl"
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
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            Da infraestrutura ao design, entregamos soluções tecnológicas completas
            que impulsionam seu negócio para o próximo nível.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-px w-24 bg-linear-to-r from-transparent via-primary to-transparent mx-auto mt-6"
          />
        </div>

        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

        {/* ─── Services Grid ──────────────────────────────────────────────── */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredServices.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </motion.div>

        {filteredServices.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center">
            <p className="text-muted-foreground">Nenhum serviço encontrado nesta categoria.</p>
          </motion.div>
        )}

        <ServiceStats />

        {/* ─── CTA ────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 text-center"
        >
          <Link to="/solicitar-servico">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full shadow-md hover:opacity-90 transition-all duration-300"
            >
              Solicitar orçamento
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            Atendimento personalizado e suporte dedicado
          </p>
        </motion.div>
      </div>
    </section>
  );
}
