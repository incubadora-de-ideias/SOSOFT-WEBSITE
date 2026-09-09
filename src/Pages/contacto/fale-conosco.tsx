// pages/FaleConnosco.tsx
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../../i18n/useTranslations";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES & DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface ContactItem {
  icon: React.ElementType;
  label: string;
  valor: string;
  href: string | null;
  description?: string;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Gradient Text ────────────────────────────────────────────────────────────
const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
    {children}
  </span>
);

// ─── Hero Section ─────────────────────────────────────────────────────────────
const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative flex items-center min-h-[70vh] overflow-hidden bg-(--surface-dark)">
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-primary to-transparent" />

      <div className="absolute rounded-full -top-32 -right-32 w-96 h-96 bg-primary/10 blur-3xl" />
      <div className="absolute rounded-full -bottom-32 -left-32 w-80 h-80 bg-(--sosoft-secondary)/10 blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #2B8CAE 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 w-full max-w-5xl px-6 py-16 mx-auto sm:py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-white/80">{t.faleConnosco.hero.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl"
          >
            {t.faleConnosco.hero.titlePart1}{" "}
            <GradientText>{t.faleConnosco.hero.titleHighlight}</GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mt-4 text-base leading-relaxed text-gray-300 sm:text-lg"
          >
            {t.faleConnosco.hero.description}
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
      >
        <span className="text-xs tracking-widest uppercase text-white/30">{t.faleConnosco.hero.explore}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-linear-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
};

// ─── Contact Card ─────────────────────────────────────────────────────────────
const ContactCard = ({ contact, index }: { contact: ContactItem; index: number }) => {
  const Icon = contact.icon;
  const [isHovered, setIsHovered] = useState(false);

  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      className="group relative p-6 bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(43,140,174,0.3), rgba(241,146,9,0.3))",
          filter: "blur(20px)",
        }}
      />

      <div className="relative flex items-start gap-5">
        <div className={`w-14 h-14 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0 transition-all duration-300 ${
          isHovered ? "bg-primary border-primary scale-110 rotate-3" : ""
        }`}>
          <Icon className={`w-6 h-6 transition-colors duration-300 ${
            isHovered ? "text-white" : "text-primary"
          }`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
            {contact.label}
          </p>
          <p className="text-sm font-semibold text-foreground wrap-break-word">
            {contact.valor}
          </p>
          {contact.description && (
            <p className="text-xs text-muted-foreground/60 mt-1 flex items-center gap-1">
              <MessageCircle size={12} />
              {contact.description}
            </p>
          )}
        </div>
        {contact.href && (
          <div className="shrink-0 mt-1">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
              isHovered ? "bg-primary text-white" : "bg-muted/50 text-muted-foreground"
            }`}>
              <ArrowRight size={14} />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );

  if (contact.href) {
    return (
      <a key={contact.label} href={contact.href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return <div key={contact.label}>{content}</div>;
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

// ─── Section Header ───────────────────────────────────────────────────────────
const SectionHeader = () => {
  const { t } = useTranslation();

  return (
    <div className="text-center mb-14">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 dark:bg-primary/10 mb-4"
      >
        <Sparkles size={14} className="text-primary" />
        <span className="text-xs font-medium tracking-wide uppercase text-primary">{t.faleConnosco.section.badge}</span>
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl"
      >
        {t.faleConnosco.section.title}{" "}
        <GradientText>{t.faleConnosco.section.highlight}</GradientText>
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
        className="max-w-xl mx-auto text-lg leading-relaxed text-muted-foreground"
      >
        {t.faleConnosco.section.description}
      </motion.p>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. MAIN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function FaleConnosco() {
  const { t } = useTranslation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Mapear os contactos do JSON para o formato esperado pelo componente
  const CONTACTOS: ContactItem[] = [
    {
      icon: Phone,
      label: t.faleConnosco.contacts[0].label,
      valor: t.faleConnosco.contacts[0].valor,
      href: "tel:+244942031240",
      description: t.faleConnosco.contacts[0].description
    },
    {
      icon: Mail,
      label: t.faleConnosco.contacts[1].label,
      valor: t.faleConnosco.contacts[1].valor,
      href: "mailto:geral@sosoft.ao",
      description: t.faleConnosco.contacts[1].description
    },
    {
      icon: MapPin,
      label: t.faleConnosco.contacts[2].label,
      valor: t.faleConnosco.contacts[2].valor,
      href: "https://www.google.com/maps/place/R.+Greg%C3%B3rio+Jos%C3%A9+Mendes,+Luanda/data=!4m2!3m1!1s0x1a51f3c965265e8b:0x21f4f4d352e24af1?sa=X&ved=1t:242&ictx=111",
      description: t.faleConnosco.contacts[2].description
    },
    {
      icon: Clock,
      label: t.faleConnosco.contacts[3].label,
      valor: t.faleConnosco.contacts[3].valor,
      href: null,
      description: t.faleConnosco.contacts[3].description
    },
  ];

  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary"
        style={{ scaleX }}
      />

      <HeroSection />

      <section className="relative py-16 overflow-hidden sm:py-24">
        <AnimatedBackground />

        <div className="relative max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionHeader />

          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-4 mb-12 sm:grid-cols-2">
            {CONTACTOS.map((contact, index) => (
              <ContactCard key={contact.label} contact={contact} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
