// pages/Servicos.tsx
import { motion } from "framer-motion";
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
  CheckCircle,
  Zap,
  Shield,
  Rocket,
  Users,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";
import { useScroll, useSpring } from "framer-motion";
import EquipeReuniao from "../../assets/equipeReuniao.jpeg";
import { useTranslation } from "../../i18n/useTranslations";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES & DATA "ESTRUTURAL" (ícone/gradiente/destaque — não muda com idioma)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface Servico {
  icon: LucideIcon;
  titulo: string;
  descricao: string;
  gradient: string;
  features: string[];
}

interface Recurso {
  titulo: string;
  descricao: string;
  destaque?: boolean;
  icon: LucideIcon;
}

const SERVICOS_META = [
  { icon: IdCard, gradient: "from-primary to-[var(--sosoft-secondary)]" },
  { icon: Code, gradient: "from-[#6C63FF] to-[#4a42b3]" },
  { icon: Cpu, gradient: "from-[#F19209] to-[#c97a07]" },
  { icon: Cloud, gradient: "from-[#10B981] to-[#059669]" },
  { icon: Laptop, gradient: "from-[#EF4444] to-[#DC2626]" },
  { icon: Wallpaper, gradient: "from-[#8B5CF6] to-[#6D28D9]" },
];

const RECURSOS_META = [
  { icon: Zap, destaque: false },
  { icon: Rocket, destaque: true },
  { icon: Shield, destaque: false },
  { icon: Users, destaque: true },
  { icon: Award, destaque: false },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
    {children}
  </span>
);

const SectionBadge = ({
  children,
  icon: Icon = Sparkles
}: {
  children: React.ReactNode;
  icon?: React.ElementType;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 dark:bg-primary/10 mb-4"
  >
    <Icon size={14} className="text-primary" />
    <span className="text-xs font-medium tracking-wide uppercase text-primary">
      {children}
    </span>
  </motion.div>
);

const SectionTitle = ({
  title,
  highlight,
  description,
  align = "center"
}: {
  title: string;
  highlight: string;
  description: string;
  align?: "center" | "left";
}) => (
  <div className={`${align === "center" ? "text-center" : "text-left"} mb-12`}>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl"
    >
      {title} <GradientText>{highlight}</GradientText>
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15, duration: 0.5 }}
      className={`h-px w-16 bg-primary/40 ${align === "center" ? "mx-auto" : ""} mt-4 mb-4`}
    />
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-lg leading-relaxed text-muted-foreground max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
    >
      {description}
    </motion.p>
  </div>
);

const ServiceCard = ({ service, index }: { service: Servico; index: number }) => {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="group p-7 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-lg transition-all duration-300"
    >
      <div className={`w-14 h-14 rounded-xl bg-linear-to-r ${service.gradient} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
        <Icon size={24} className="text-white" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{service.titulo}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.descricao}</p>

      <div className="flex flex-wrap gap-2">
        {service.features.map((feature, i) => (
          <span
            key={i}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-muted/50 text-muted-foreground border border-border/50"
          >
            {feature}
          </span>
        ))}
      </div>

      <div className="h-px mt-5 overflow-hidden rounded-full bg-border">
        <div className="h-full w-0 group-hover:w-full bg-linear-to-r from-primary to-(--sosoft-secondary) transition-all duration-500 rounded-full" />
      </div>
    </motion.div>
  );
};

const ResourceCard = ({ recurso, learnMore }: { recurso: Recurso; learnMore: string }) => {
  const Icon = recurso.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className={`group p-7 rounded-2xl border transition-all duration-300 ${
        recurso.destaque
          ? "bg-(--surface-dark) border-white/10 hover:border-primary/40"
          : "bg-card border-border hover:border-primary/30"
      }`}
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
        recurso.destaque
          ? "bg-primary/20"
          : "bg-primary/10"
      }`}>
        <Icon size={22} className="text-primary" />
      </div>
      <h3 className={`text-lg font-bold mb-2 ${
        recurso.destaque ? "text-white" : "text-foreground"
      }`}>
        {recurso.titulo}
      </h3>
      <p className={`text-sm leading-relaxed mb-6 ${
        recurso.destaque ? "text-white/60" : "text-muted-foreground"
      }`}>
        {recurso.descricao}
      </p>

      <Link to="/solicitar-servico">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
            recurso.destaque
              ? "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25"
              : "bg-muted text-foreground hover:bg-primary hover:text-white border border-border hover:border-primary"
          }`}
        >
          {learnMore}
          <ArrowRight size={16} />
        </motion.button>
      </Link>
    </motion.div>
  );
};

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative flex items-center min-h-[70vh] overflow-hidden bg-(--surface-dark)">
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-primary to-transparent" />
      <div className="absolute rounded-full -top-32 -right-32 w-96 h-96 bg-primary/10 blur-3xl" />
      <div className="absolute rounded-full -bottom-32 -left-32 w-80 h-80 bg-(--sosoft-secondary)/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl px-6 py-20 mx-auto sm:py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-white/80">{t.servicesPage.hero.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl"
          >
            {t.servicesPage.hero.titlePart1}{" "}
            <GradientText>{t.servicesPage.hero.titleHighlight}</GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mt-6 text-base leading-relaxed text-gray-300 sm:text-lg"
          >
            {t.servicesPage.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8"
          >
            <Link to="/solicitar-servico">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300"
              >
                {t.servicesPage.hero.cta}
                <ArrowRight size={18} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
      >
        <span className="text-xs tracking-widest uppercase text-white/30">{t.servicesPage.hero.explore}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-linear-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
};

const ImageSection = () => {
  const { t } = useTranslation();

  return (
    <div className="grid items-center grid-cols-1 gap-10 mb-20 lg:grid-cols-2 lg:gap-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden shadow-xl rounded-2xl group"
      >
        <img
          src={EquipeReuniao}
          alt="Equipa SOSOFT em reunião"
          className="object-cover w-full transition-transform duration-700 h-72 sm:h-96 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-(--surface-dark)/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-5 left-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5">
          <p className="text-xs font-semibold text-white">{t.servicesPage.imageSection.captionTitle}</p>
          <p className="text-xs text-white/60">{t.servicesPage.imageSection.captionSubtitle}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <SectionBadge>{t.servicesPage.imageSection.badge}</SectionBadge>
        <SectionTitle
          title={t.servicesPage.imageSection.title}
          highlight={t.servicesPage.imageSection.highlight}
          description={t.servicesPage.imageSection.description}
          align="left"
        />
        <div className="space-y-3 mt-6">
          {t.servicesPage.imageSection.checklist.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex items-center gap-3 text-sm text-foreground/80"
            >
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const CTACard = () => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group bg-linear-to-br from-primary to-(--sosoft-secondary) p-7 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-primary/30 transition-all duration-400 flex flex-col items-center justify-center text-center"
    >
      <div className="flex items-center justify-center w-12 h-12 mb-4 border bg-white/15 border-white/20 rounded-xl">
        <ArrowRight className="w-6 h-6 text-white" />
      </div>
      <h3 className="mb-3 text-lg font-bold text-white">{t.servicesPage.ctaCard.title}</h3>
      <p className="mb-5 text-sm leading-relaxed text-white/80">
        {t.servicesPage.ctaCard.description}
      </p>
      <Link to="/solicitar-servico">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold rounded-xl hover:bg-gray-50 transition-colors duration-200"
        >
          {t.servicesPage.ctaCard.cta}
          <ArrowRight size={18} />
        </motion.button>
      </Link>
    </motion.div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. MAIN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function ServicosPage() {
  const { t } = useTranslation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const SERVICOS: Servico[] = SERVICOS_META.map((meta, i) => ({
    ...meta,
    ...t.servicesPage.services[i],
  }));

  const RECURSOS: Recurso[] = RECURSOS_META.map((meta, i) => ({
    ...meta,
    ...t.servicesPage.resources[i],
  }));

  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary"
        style={{ scaleX }}
      />

      <HeroSection />

      {/* ─── SERVICES GRID ──────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle
            title={t.servicesPage.grid.title}
            highlight={t.servicesPage.grid.highlight}
            description={t.servicesPage.grid.description}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICOS.map((service, index) => (
              <ServiceCard key={service.titulo} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── IMAGE + TEXT SECTION ───────────────────────────────────────── */}
      <section className="py-20 bg-muted/40 sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <ImageSection />
        </div>
      </section>

      {/* ─── RESOURCES SECTION ───────────────────────────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle
            title={t.servicesPage.resourcesSection.title}
            highlight={t.servicesPage.resourcesSection.highlight}
            description={t.servicesPage.resourcesSection.description}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RECURSOS.map((recurso) => (
              <ResourceCard key={recurso.titulo} recurso={recurso} learnMore={t.servicesPage.resourceCard.learnMore} />
            ))}
            <CTACard />
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ────────────────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden bg-(--surface-dark) sm:py-28">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -top-40 -right-40 w-150 h-150 bg-(--sosoft-secondary)/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-150 h-150 bg-primary/10 rounded-full blur-3xl" />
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-xs font-medium tracking-wide">
                {t.servicesPage.finalCta.badge}
              </span>
            </div>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              {t.servicesPage.finalCta.titlePart1}
              <br />
              {t.servicesPage.finalCta.titlePart2} <GradientText>{t.servicesPage.finalCta.titleHighlight}</GradientText>
            </h2>

            <p className="max-w-xl mx-auto mb-10 text-base leading-relaxed text-gray-400">
              {t.servicesPage.finalCta.description}
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contacto">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-primary text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/45 transition-all duration-300 text-base"
                >
                  {t.servicesPage.finalCta.ctaPrimary}
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/solicitar-servico">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 text-base"
                >
                  {t.servicesPage.finalCta.ctaSecondary}
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
