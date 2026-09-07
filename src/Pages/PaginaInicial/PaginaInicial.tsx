// pages/Home.tsx
import { motion, useScroll, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  HeartHandshake,
  TrendingUp,
  Shield,
  Code,
  Smartphone,
  Rocket,
  Target,
  Star,
  Users,
  Award,
  Clock,
  Sparkles,
  Layers,
  Gauge,
  Lock,
  Github,
  Figma,
  Chrome,
  Apple,
  MoveRight,
  Send,
  Phone,
  Mail
} from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";
import { useInView } from "react-intersection-observer";
import video from "../../assets/video1.mp4";
import videogif from "../../assets/codeGif.mp4";
import Servicos from "./Serviços";
import TechMarquee from "../../Components/stack/techMarq";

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
  accent: "primary" | "secondary";
}

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
  rating: number;
}

// Classes por "accent" — só duas variações, para manter a marca consistente
const ACCENT_TILE = {
  primary: "bg-primary",
  secondary: "bg-[var(--sosoft-secondary)]",
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. DADOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const STATS: StatItem[] = [
  { icon: Users, value: "150+", label: "Clientes Ativos" },
  { icon: Code, value: "450+", label: "Projetos Entregues" },
  { icon: Award, value: "12", label: "Prêmios Recebidos" },
  { icon: Clock, value: "7+", label: "Anos de Experiência" },
];

const DIFFERENTIALS: Differential[] = [
  { icon: Zap, title: "Performance Extrema", description: "Soluções otimizadas para máxima velocidade e eficiência operacional.", accent: "primary" },
  { icon: Shield, title: "Segurança Total", description: "Proteção de dados com os mais rigorosos padrões de segurança.", accent: "secondary" },
  { icon: Rocket, title: "Inovação Contínua", description: "Sempre atualizados com as últimas tendências tecnológicas.", accent: "primary" },
  { icon: Target, title: "Resultados Mensuráveis", description: "ROI claro e mensurável em todas as soluções entregues.", accent: "secondary" },
  { icon: HeartHandshake, title: "Suporte Dedicado", description: "Acompanhamento personalizado em todas as fases do projeto.", accent: "primary" },
  { icon: TrendingUp, title: "Escalabilidade", description: "Soluções que crescem junto com seu negócio.", accent: "secondary" },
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
  { icon: Gauge, title: "Alta Performance", description: "Otimizado para velocidade máxima", accent: "primary" as const },
  { icon: Lock, title: "Segurança Avançada", description: "Proteção em todos os níveis", accent: "secondary" as const },
  { icon: Layers, title: "Arquitetura Moderna", description: "Escalável e robusta", accent: "primary" as const },
  { icon: Smartphone, title: "Mobile First", description: "Experiência em qualquer dispositivo", accent: "secondary" as const },
];

const TRUSTED_COMPANIES = [
  { name: "Google", icon: Chrome },
  { name: "Apple", icon: Apple },
  { name: "GitHub", icon: Github },
  { name: "Figma", icon: Figma },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Número animado ───────────────────────────────────────────────────────────
const AnimatedNumber = ({ value, label, icon: Icon, delay = 0 }: StatItem & { delay?: number }) => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [count, setCount] = useState(0);
  const target = useMemo(() => parseInt(value.replace("+", "")), [value]);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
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
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        <Icon size={22} className="text-primary" />
        <span className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl tabular-nums">
          {inView ? count : 0}
          {value.includes("+") ? "+" : ""}
        </span>
      </div>
      <p className="text-sm font-medium text-white/60">{label}</p>
    </motion.div>
  );
};

// ─── Texto em gradiente — só as duas cores da marca ──────────────────────────
const GradientText = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`bg-linear-to-r from-primary to-[var(--sosoft-secondary)] bg-clip-text text-transparent ${className}`}>
    {children}
  </span>
);

// ─── Cabeçalho de secção ──────────────────────────────────────────────────────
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
      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-4"
    >
      <Sparkles size={14} className="text-primary" />
      <span className="text-xs font-medium tracking-wide uppercase text-primary">{badge}</span>
    </motion.div>

    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.08 }}
      className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
    >
      {title} <GradientText>{highlight}</GradientText>
    </motion.h2>

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.14 }}
      className={`mt-4 text-lg leading-relaxed text-muted-foreground max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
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
  accent
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  accent: "primary" | "secondary";
}) => (
  <motion.div
    whileHover={{ y: -3 }}
    className="p-6 transition-all duration-300 border bg-card border-border rounded-2xl hover:shadow-lg"
  >
    <div className={`w-12 h-12 rounded-xl ${ACCENT_TILE[accent]} flex items-center justify-center mb-4`}>
      <Icon size={20} className="text-white" />
    </div>
    <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </motion.div>
);

// ─── Testimonial Card ─────────────────────────────────────────────────────────
const TestimonialCard = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.08 }}
    className="relative p-8 transition-shadow duration-300 border bg-card border-border rounded-2xl hover:shadow-lg"
  >
    <div className="flex gap-1 mb-4">
      {[...Array(testimonial.rating)].map((_, i) => (
        <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
      ))}
    </div>

    <p className="mb-6 leading-relaxed text-muted-foreground">{testimonial.content}</p>

    <div className="flex items-center gap-4">
      <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full" loading="lazy" />
      <div>
        <p className="font-semibold text-foreground">{testimonial.name}</p>
        <p className="text-sm text-muted-foreground">{testimonial.role} • {testimonial.company}</p>
      </div>
    </div>
  </motion.div>
);

// ─── Botão CTA ────────────────────────────────────────────────────────────────
const CTAButton = ({
  to,
  children,
  variant = "primary",
  icon: Icon = ArrowRight,
  className = ""
}: {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  icon?: React.ElementType;
  className?: string;
}) => {
  const variants = {
    primary: "bg-primary text-primary-foreground shadow-md hover:opacity-90",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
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

// ─── Vídeo carregado só quando entra em vista (poupa banda larga) ────────────
const LazyVideo = ({ src, className }: { src: string; className?: string }) => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <div ref={ref} className={className}>
      {inView && (
        <video autoPlay muted loop playsInline preload="metadata" className="object-cover w-full h-full">
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 4. COMPONENTE PRINCIPAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  return (
    <div className="relative overflow-x-hidden bg-background">
      {/* ─── Barra de progresso de scroll ───────────────────────────────── */}
      <motion.div className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary" style={{ scaleX }} />

      {/* ─── HERO ────────────────────────────────────────────────────────
          Fundo sempre escuro (vídeo + overlay) — não segue o tema claro/escuro,
          é uma escolha de identidade visual para a secção de abertura. */}
      <section ref={heroRef} className="relative flex items-center min-h-screen overflow-hidden bg-[var(--surface-dark)]">
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 object-cover w-full h-full"
            onLoadedData={() => setIsVideoLoaded(true)}
          >
            <source src={video} type="video/mp4" />
          </video>
        </div>

        {!isVideoLoaded && (
          <div className="absolute inset-0 bg-linear-to-br from-[var(--surface-dark)] to-black/40 animate-pulse" />
        )}

        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

        <div className="relative z-10 w-full max-w-7xl px-6 py-32 mx-auto sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-white/80">
                Inovação e Tecnologia — Angola
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-xl mt-6 text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              A SOSOFT é uma empresa de tecnologia que transforma ideias em soluções
              digitais inovadoras, conectando negócios ao futuro através de tecnologia
              de ponta e expertise local.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <CTAButton to="/servicos" variant="primary" icon={MoveRight}>
                Começar projeto
              </CTAButton>
              <CTAButton to="/sobre" variant="outline">
                Saiba mais
              </CTAButton>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-12">
              <p className="mb-4 text-xs font-medium tracking-widest uppercase text-white/40">
                Confiado por empresas líderes
              </p>
              <div className="flex items-center gap-6">
                {TRUSTED_COMPANIES.map((company) => {
                  const Icon = company.icon;
                  return (
                    <div key={company.name} className="flex items-center gap-2 transition-colors duration-300 text-white/40 hover:text-white/70">
                      <Icon size={20} />
                      <span className="text-sm font-medium">{company.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
        >
          <span className="text-xs tracking-widest uppercase text-white/30">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-linear-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ─── STATS ───────────────────────────────────────────────────────── */}
      <section className="relative py-16 bg-[var(--surface-dark)]">
        <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat, index) => (
              <AnimatedNumber key={stat.label} {...stat} delay={index * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-background">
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

      {/* ─── DIFERENCIAIS ────────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden bg-muted/40">
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, var(--foreground) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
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
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="p-8 transition-all duration-300 border bg-card border-border rounded-2xl hover:shadow-lg"
                >
                  <div className={`w-14 h-14 rounded-xl ${ACCENT_TILE[d.accent]} flex items-center justify-center mb-5`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">{d.title}</h3>
                  <p className="text-sm text-muted-foreground">{d.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVIÇOS ────────────────────────────────────────────────────── */}
      <Servicos />

      {/* ─── STACK TECNOLÓGICA ───────────────────────────────────────────── */}
      <TechMarquee />

      {/* ─── SHOWCASE EM VÍDEO ───────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge="Showcase"
            title="Tecnologia em"
            highlight="ação"
            description="Veja como construímos soluções inovadoras que fazem a diferença no dia a dia."
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden border shadow-xl rounded-2xl border-border"
          >
            <LazyVideo src={videogif} className="w-full h-80 sm:h-112.5 bg-muted" />
          </motion.div>
        </div>
      </section>

      {/* ─── TESTEMUNHOS ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-muted/40">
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

      {/* ─── CTA FINAL ───────────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden bg-[var(--surface-dark)]">
        <div className="absolute inset-0">
          <div className="absolute top-0 -translate-x-1/2 rounded-full left-1/2 w-150 h-80 bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[var(--sosoft-secondary)]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl px-4 mx-auto text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-white/80">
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

            <div className="flex flex-col items-center justify-center gap-4 mt-8 text-sm sm:flex-row text-white/40">
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-primary" />
                +244 942 031 240
              </span>
              <span className="hidden sm:block">•</span>
              <span className="flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                geral@sosoft.ao
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
