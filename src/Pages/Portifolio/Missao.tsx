// components/MissaoVisaoValores.tsx
import { motion } from "framer-motion";
import { Target, Eye, Gem, Sparkles} from "lucide-react";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES & DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface Pilar {
  icon: React.ElementType;
  titulo: string;
  descricao: string;
  accent: string;
  gradient: string;
  valores?: string[];
  iconBg: string;
}

const PILARES: Pilar[] = [
  {
    icon: Target,
    titulo: "Missão",
    accent: "#2B8CAE",
    gradient: "from-primary to-[var(--sosoft-secondary)]",
    iconBg: "bg-primary/10",
    descricao:
      "Desenvolver soluções tecnológicas que conectam instituições ao futuro, promovendo inovação, eficiência e impacto social através da excelência em software.",
  },
  {
    icon: Eye,
    titulo: "Visão",
    accent: "#F19209",
    gradient: "from-[#F19209] to-[#c97a07]",
    iconBg: "bg-[#F19209]/10",
    descricao:
      "Ser referência nacional em soluções digitais para educação e gestão institucional, expandindo a nossa actuação para além de Angola com inovação constante.",
  },
  {
    icon: Gem,
    titulo: "Valores",
    accent: "#6C63FF",
    gradient: "from-[#6C63FF] to-[#4a42b3]",
    iconBg: "bg-[#6C63FF]/10",
    descricao: "",
    valores: ["Ética", "Inovação", "Compromisso", "Excelência", "Colaboração"],
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Gradient Text ────────────────────────────────────────────────────────────
const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
    {children}
  </span>
);

// ─── Section Badge ────────────────────────────────────────────────────────────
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

// ─── Section Title ────────────────────────────────────────────────────────────
const SectionTitle = ({
  title,
  highlight,
  description,
}: {
  title: string;
  highlight: string;
  description: string;
}) => (
  <div className="text-center mb-14">
    <SectionBadge>Quem Somos</SectionBadge>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl"
    >
      {title}{" "}
      <GradientText>{highlight}</GradientText>
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15, duration: 0.5 }}
      className="h-px w-16 bg-linear-to-r from-primary to-(--sosoft-secondary) mx-auto mt-4 mb-4"
    />
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="max-w-2xl mx-auto text-lg leading-relaxed text-muted-foreground"
    >
      {description}
    </motion.p>
  </div>
);

// ─── Pilar Card ──────────────────────────────────────────────────────────────
const PilarCard = ({ pilar, index }: { pilar: Pilar; index: number }) => {
  const Icon = pilar.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group relative p-8 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Gradient Glow on Hover */}
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${pilar.accent}30, transparent)`,
          filter: "blur(20px)",
        }}
      />

      <div className="relative">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-xl ${pilar.iconBg} flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <Icon size={28} style={{ color: pilar.accent }} />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-foreground mb-3">{pilar.titulo}</h3>

        {/* Description or Values */}
        {pilar.valores ? (
          <div className="flex flex-wrap gap-2">
            {pilar.valores.map((v) => (
              <span
                key={v}
                className="px-3 py-1.5 text-xs font-semibold rounded-full border"
                style={{
                  backgroundColor: `${pilar.accent}10`,
                  color: pilar.accent,
                  borderColor: `${pilar.accent}20`
                }}
              >
                {v}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {pilar.descricao}
          </p>
        )}

        {/* Animated Bar */}
        <div className="h-px mt-6 overflow-hidden rounded-full bg-border">
          <div
            className="h-full w-0 group-hover:w-full transition-all duration-500 rounded-full"
            style={{ backgroundColor: pilar.accent }}
          />
        </div>

        {/* Decorative Number */}
        <div className="absolute -top-2 -right-2 text-7xl font-bold opacity-5 text-foreground select-none">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>
    </motion.div>
  );
};

// ─── Animated Background ──────────────────────────────────────────────────────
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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. MAIN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function MissaoVisaoValores() {
  return (
    <section
      className="relative py-20 overflow-hidden bg-background sm:py-28"
      id="institucional"
    >
      <AnimatedBackground />

      <div className="relative max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        {/* Header */}
        <SectionTitle
          title="Nossa"
          highlight="Identidade"
          description="Os pilares que norteiam a nossa actuação e o compromisso com a excelência."
        />

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILARES.map((pilar, index) => (
            <PilarCard key={pilar.titulo} pilar={pilar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
