import { motion, useScroll, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Zap,
  HeartHandshake,
  TrendingUp,
  Shield,
  Smartphone,
  Rocket,
  Target,
  Sparkles,
  Layers,
  Gauge,
  Lock,
  MoveRight,
  Send,
} from "lucide-react";
import { useState, useRef } from "react";
import { useInView } from "react-intersection-observer";
import video from "../../assets/video3.mp4";
import videogif from "../../assets/codeGif.mp4";
import Servicos from "./Serviços";
import TechMarquee from "../../Components/stack/techMarq";
import { useTranslation } from "../../i18n/useTranslations";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
interface Differential {
  icon: React.ElementType;
  title: string;
  description: string;
  accent: "primary" | "secondary";
}

const ACCENT_TILE = {
  primary: "bg-primary",
  secondary: "bg-[var(--sosoft-secondary)]",
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. DADOS "ESTRUTURAIS" (ícone + accent) — não dependem do idioma,
//    por isso continuam fora do componente. O texto vem do translations.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const DIFFERENTIALS_META = [
  { icon: Zap, accent: "primary" as const },
  { icon: Shield, accent: "secondary" as const },
  { icon: Rocket, accent: "primary" as const },
  { icon: Target, accent: "secondary" as const },
  { icon: HeartHandshake, accent: "primary" as const },
  { icon: TrendingUp, accent: "secondary" as const },
];

const FEATURES_META = [
  { icon: Gauge, accent: "primary" as const },
  { icon: Lock, accent: "secondary" as const },
  { icon: Layers, accent: "primary" as const },
  { icon: Smartphone, accent: "secondary" as const },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const GradientText = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent ${className}`}>
    {children}
  </span>
);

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
      className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl lg:text-5xl"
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
  const { t } = useTranslation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // ── junta o "meta" (ícone/accent) com o texto traduzido, por índice ──────
  const DIFFERENTIALS: Differential[] = DIFFERENTIALS_META.map((meta, i) => ({
    ...meta,
    ...t.home.differentials.items[i],
  }));

  const FEATURES = FEATURES_META.map((meta, i) => ({
    ...meta,
    ...t.home.features.items[i],
  }));

  return (
    <div className="relative overflow-x-hidden bg-background">
      <motion.div className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary" style={{ scaleX }} />

      {/* ─── HERO ────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative flex items-center min-h-screen overflow-hidden bg-(--surface-dark)">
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
          <div className="absolute inset-0 bg-linear-to-br from-(--surface-dark) to-black/40 animate-pulse" />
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
                {t.home.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {t.home.hero.titleLine1}
              <br />
              <GradientText className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
                {t.home.hero.titleHighlight}
              </GradientText>
              <br />
              {t.home.hero.titleLine3}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-xl mt-6 text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              {t.home.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <CTAButton to="/servicos" variant="primary" icon={MoveRight}>
                {t.home.hero.ctaPrimary}
              </CTAButton>
              <CTAButton to="/sobre" variant="outline">
                {t.home.hero.ctaSecondary}
              </CTAButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
        >
          <span className="text-xs tracking-widest uppercase text-white/30">{t.home.hero.scroll}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-linear-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ─── FEATURES ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge={t.home.features.badge}
            title={t.home.features.title}
            highlight={t.home.features.highlight}
            description={t.home.features.description}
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
            badge={t.home.differentials.badge}
            title={t.home.differentials.title}
            highlight={t.home.differentials.highlight}
            description={t.home.differentials.description}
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
      <div>
        <SectionHeader
          badge={t.home.stackSection.badge}
          title={t.home.stackSection.title}
          highlight={t.home.stackSection.highlight}
          description={t.home.stackSection.description}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className=""
        >
          <TechMarquee />
        </motion.div>
      </div>

      {/* ─── SHOWCASE EM VÍDEO ───────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader
            badge={t.home.showcase.badge}
            title={t.home.showcase.title}
            highlight={t.home.showcase.highlight}
            description={t.home.showcase.description}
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

      {/* ─── CTA FINAL ───────────────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden bg-(--surface-dark)">
        <div className="absolute inset-0">
          <div className="absolute top-0 -translate-x-1/2 rounded-full left-1/2 w-150 h-80 bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-(--sosoft-secondary)/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl px-4 mx-auto text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              badge={t.home.finalCta.badge}
              title={t.home.finalCta.title}
              highlight={t.home.finalCta.highlight}
              description={t.home.finalCta.description}
            />

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTAButton to="/solicitar-servico" variant="primary" icon={Send}>
                {t.home.finalCta.ctaPrimary}
              </CTAButton>
              <CTAButton to="/servicos" variant="outline" icon={ArrowRight}>
                {t.home.finalCta.ctaSecondary}
              </CTAButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
