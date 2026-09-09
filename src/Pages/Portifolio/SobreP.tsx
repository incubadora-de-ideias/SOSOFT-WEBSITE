// components/SobreP.tsx
import { motion } from "framer-motion";
import SobrePort from "../../assets/SOSOFT1.svg";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";
import { Sparkles, Users, Globe, Rocket } from "lucide-react";
import { useTranslation } from "../../i18n/useTranslations";

interface Stat {
  valor: string;
  label: string;
  icon: React.ElementType;
}

// ── só ícone — texto vem do translations ────────────────────────────────
const STATS_META = [
  { icon: Rocket },
  { icon: Users },
  { icon: Globe },
];

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
    {children}
  </span>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 dark:bg-primary/10 text-primary text-xs font-semibold tracking-wide mb-5">
    <Sparkles size={14} />
    {children}
  </span>
);

const StatCard = ({ stat, index }: { stat: Stat; index: number }) => {
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group p-4 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-1.5">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
          <Icon size={16} className="text-primary group-hover:text-white transition-colors duration-300" />
        </div>
        <div className="text-2xl font-bold text-primary">{stat.valor}</div>
      </div>
      <div className="text-xs text-muted-foreground ml-11">{stat.label}</div>
    </motion.div>
  );
};

const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-125 h-125 bg-primary/5 rounded-full blur-3xl animate-pulse" />
    <div className="absolute -bottom-40 -left-40 w-100 h-100 bg-(--sosoft-secondary)/5 rounded-full blur-3xl animate-pulse delay-1000" />
    <div
      className="absolute inset-0 opacity-[0.02]"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #2B8CAE 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}
    />
  </div>
);

const FloatingBadge = () => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
      className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-linear-to-r from-primary to-(--sosoft-secondary) text-white px-5 py-3 rounded-2xl shadow-lg shadow-primary/30 z-10"
    >
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          <span className="text-2xl font-bold leading-none">{t.portfolio.sobreP.satisfaction.value}</span>
        </div>
        <div className="h-8 w-px bg-white/30 mx-1" />
        <div>
          <div className="text-xs font-medium leading-tight">{t.portfolio.sobreP.satisfaction.line1}</div>
          <div className="text-[10px] text-white/70">{t.portfolio.sobreP.satisfaction.line2}</div>
        </div>
      </div>
    </motion.div>
  );
};

const ImageContainer = () => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative lg:w-1/2"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-(--sosoft-secondary)/5 to-primary/5 rounded-3xl blur-2xl pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-(--sosoft-secondary)/10 rounded-full blur-2xl animate-pulse delay-1000" />

        <ImageProtetor
          src={SobrePort}
          alt={t.portfolio.sobreP.imageAlt}
          className="relative w-full max-w-lg mx-auto drop-shadow-2xl"
        />

        <FloatingBadge />

        <div className="absolute -top-4 -right-4 w-3 h-3 rounded-full bg-primary/30 animate-pulse" />
        <div className="absolute top-1/2 -right-6 w-2 h-2 rounded-full bg-(--sosoft-secondary)/30 animate-pulse delay-500" />
        <div className="absolute -bottom-2 right-1/4 w-2.5 h-2.5 rounded-full bg-primary/20 animate-pulse delay-1000" />
      </div>
    </motion.div>
  );
};

const TextContent = () => {
  const { t } = useTranslation();

  const STATS: Stat[] = STATS_META.map((meta, i) => ({
    ...meta,
    ...t.portfolio.sobreP.stats[i],
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="lg:w-1/2"
    >
      <Badge>{t.portfolio.sobreP.badge}</Badge>

      <h2 className="mb-2 text-3xl font-bold leading-snug text-foreground sm:text-4xl">
        {t.portfolio.sobreP.title}{" "}
        <GradientText>{t.portfolio.sobreP.titleHighlight}</GradientText>
      </h2>

      <div className="h-px w-12 bg-linear-to-r from-primary to-(--sosoft-secondary) mb-6 mt-3" />

      <div className="mb-8 space-y-4 text-sm leading-relaxed text-muted-foreground">
        {t.portfolio.sobreP.paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        {STATS.map((stat, index) => (
          <StatCard key={stat.label} stat={stat} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default function SobreP() {
  return (
    <section
      className="relative py-16 overflow-hidden bg-background sm:py-24"
      id="sobre"
    >
      <AnimatedBackground />

      <div className="relative max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <TextContent />
          <ImageContainer />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        />
      </div>
    </section>
  );
}
