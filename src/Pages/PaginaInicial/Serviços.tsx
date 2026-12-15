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
  CheckCircle2,
  Layers,
  Server,
  Palette,
} from "lucide-react";
import { useState, useRef } from "react";
import { useTranslation } from "../../i18n/useTranslations";

interface Servico {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: "primary" | "secondary";
  features: string[];
  category: "development" | "infrastructure" | "design";
  tags: string[];
}

// ── "meta" estrutural (ícone/accent/category) — não muda com o idioma ──────
const SERVICES_META = [
  { icon: Code, accent: "primary" as const, category: "development" as const },
  { icon: IdCard, accent: "secondary" as const, category: "development" as const },
  { icon: Cpu, accent: "primary" as const, category: "infrastructure" as const },
  { icon: Cloud, accent: "secondary" as const, category: "infrastructure" as const },
  { icon: Laptop, accent: "primary" as const, category: "infrastructure" as const },
  { icon: Wallpaper, accent: "secondary" as const, category: "design" as const },
];

const CATEGORY_META = [
  { id: "all" as const, icon: Layers },
  { id: "development" as const, icon: Code },
  { id: "infrastructure" as const, icon: Server },
  { id: "design" as const, icon: Palette },
];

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

      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl ${accent.bar}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ transformOrigin: "left" }}
      />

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

const CategoryFilter = ({
  categories,
  active,
  onChange,
}: {
  categories: { id: string; icon: LucideIcon; label: string }[];
  active: string;
  onChange: (category: string) => void;
}) => (
  <div className="flex flex-wrap justify-center gap-2 mb-12">
    {categories.map((cat) => {
      const Icon = cat.icon;
      const isActive = active === cat.id;
      return (
        <motion.button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${isActive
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

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
    {children}
  </span>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTE PRINCIPAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Servicos() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef<HTMLElement>(null);

  const SERVICES: Servico[] = SERVICES_META.map((meta, i) => ({
    ...meta,
    ...t.services.items[i],
  }));

  const CATEGORIES = CATEGORY_META.map((meta) => ({
    ...meta,
    label: t.services.categories[meta.id],
  }));

  const filteredServices = SERVICES.filter(
    service => activeCategory === "all" || service.category === activeCategory
  );

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-background sm:py-32">
      <AnimatedBackground />

      <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-primary">
              {t.services.badge}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold text-foreground sm:text-5xl md:text-6xl"
          >
            {t.services.title}
            <br />
            <GradientText>{t.services.highlight}</GradientText>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            {t.services.description}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-px w-24 bg-linear-to-r from-transparent via-primary to-transparent mx-auto mt-6"
          />
        </div>

        <CategoryFilter categories={CATEGORIES} active={activeCategory} onChange={setActiveCategory} />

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
            <p className="text-muted-foreground">{t.services.emptyState}</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
