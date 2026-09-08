
import { motion } from "framer-motion";
import {
  Sparkles,
} from "lucide-react";
import { Servicos } from "../../Data/ServicosESolucoes/ServicosESolucoes";
import React from "react";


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
    <SectionBadge>O que oferecemos</SectionBadge>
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

// ─── Service Card ─────────────────────────────────────────────────────────────
const ServiceCard = ({
  servico,
  index
}: {
  servico: { icon: React.ElementType; title: string; desc: string; color: string };
  index: number;
}) => {
  const Icon = servico.icon;
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      className="group relative p-7 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Gradient Glow */}
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${servico.color}30, transparent)`,
          filter: "blur(20px)",
        }}
      />

      <div className="relative">
        {/* Ícone com gradiente */}
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{ backgroundColor: `${servico.color}15` }}
        >
          <Icon size={26} style={{ color: servico.color }} />
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {servico.title}
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {servico.desc}
        </p>

        {/* Barra animada com gradiente */}
        <div className="h-px mt-5 overflow-hidden rounded-full bg-border">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${servico.color}, ${servico.color}60)`,
              width: isHovered ? "100%" : "0%"
            }}
            transition={{ duration: 0.5 }}
          />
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
// 2. MAIN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function ServicosESolucoes() {
  return (
    <section
      className="relative py-20 overflow-hidden bg-muted/40 sm:py-28"
      id="servicos"
    >
      <AnimatedBackground />

      <div className="relative max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        {/* Header */}
        <SectionTitle
          title="Serviços e"
          highlight="Soluções"
          description="Portfólio completo de serviços tecnológicos para impulsionar a transformação digital da sua empresa com qualidade e inovação."
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Servicos.map((servico, index) => (
            <ServiceCard key={index} servico={servico} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
