// pages/Portfolio.tsx
import { motion, useScroll, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";
import MissaoVisaoValores from "./Missao";
import SobreP from "./SobreP";
import Projectos from "./Projectos";
import ServicosESolucoes from "./ServiP";
import { useTranslation } from "../../i18n/useTranslations";

const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
    {children}
  </span>
);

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
          backgroundImage: `
            radial-gradient(circle at 1px 1px, #2B8CAE 1px, transparent 0)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 w-full max-w-5xl px-6 py-20 mx-auto sm:py-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-white/80">{t.portfolio.hero.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl"
          >
            {t.portfolio.hero.titlePart1}{" "}
            <GradientText>{t.portfolio.hero.titleHighlight}</GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mt-6 text-base leading-relaxed text-gray-300 sm:text-lg"
          >
            {t.portfolio.hero.description}
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
      >
        <span className="text-xs tracking-widest uppercase text-white/30">{t.portfolio.hero.explore}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-linear-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
};

const SectionDivider = () => (
  <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
    <div className="h-px bg-linear-to-r from-transparent via-border to-transparent" />
  </div>
);

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary"
        style={{ scaleX }}
      />

      <HeroSection />

      <section className="relative">
        <SobreP />
      </section>

      <SectionDivider />

      <section className="relative">
        <ServicosESolucoes />
      </section>

      <SectionDivider />

      <section className="relative">
        <Projectos />
      </section>

      <SectionDivider />

      <section className="relative">
        <MissaoVisaoValores />
      </section>
    </div>
  );
}
