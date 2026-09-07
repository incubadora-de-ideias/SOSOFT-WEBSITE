// pages/Home.tsx
import { motion, useScroll, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle,
  Zap,
  HeartHandshake,
  TrendingUp,
  Play,
  Shield,
  Code,
  Cloud,
  Smartphone,
  Rocket,
  Database,
  Globe,
  Bot,
  Target,
} from "lucide-react";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useInView } from "react-intersection-observer";
import video from "../../assets/video1.mp4";
import videogif from "../../assets/codeGif.mp4";
import Servicos from "./Serviços";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. DADOS ESTÁTICOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const DIFFERENTIALS = [
  {
    icon: Zap,
    title: "Soluções Modernas",
    description: "Trabalhamos com tecnologias atualizadas, confiáveis e preparadas para o futuro.",
    color: "#2B8CAE"
  },
  {
    icon: HeartHandshake,
    title: "Suporte Dedicado",
    description: "Acompanhamento contínuo e personalizado em todas as fases do projeto.",
    color: "#2B8CAE"
  },
  {
    icon: TrendingUp,
    title: "Foco em Resultados",
    description: "Entregamos soluções com impacto direto e mensurável no seu negócio.",
    color: "#2B8CAE"
  },
  {
    icon: Shield,
    title: "Segurança Garantida",
    description: "Proteção de dados e conformidade com as melhores práticas do mercado.",
    color: "#2B8CAE"
  },
  {
    icon: Rocket,
    title: "Inovação Constante",
    description: "Sempre atualizados com as últimas tendências tecnológicas do mercado.",
    color: "#2B8CAE"
  },
  {
    icon: Target,
    title: "Estratégia Personalizada",
    description: "Soluções sob medida para as necessidades específicas do seu negócio.",
    color: "#2B8CAE"
  }
];

const TECH_STACK = [
  { icon: Code, label: "React & Next.js" },
  { icon: Cloud, label: "Cloud Computing" },
  { icon: Smartphone, label: "Mobile First" },
  { icon: Database, label: "Big Data" },
  { icon: Bot, label: "Inteligência Artificial" },
  { icon: Globe, label: "Web3 & Blockchain" },
];



const BULLETS = [
  "Soluções Inovadoras",
  "Suporte Especializado",
  "Tecnologia de Ponta",
  "Resultados Garantidos"
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES REUTILIZÁVEIS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Animated Counter ─────────────────────────────────────────────────────────
const AnimatedCounter = ({
  value,
  label,
  icon: Icon,
  delay = 0
}: {
  value: string;
  label: string;
  icon: React.ElementType;
  delay?: number;
}) => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [count, setCount] = useState(0);

  const targetNumber = useMemo(() => {
    const num = parseInt(value.replace('+', ''));
    return isNaN(num) ? 0 : num;
  }, [value]);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 2000;
    const increment = targetNumber / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [inView, targetNumber]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center group"
    >
      <div className="relative inline-block">
        <div className="absolute inset-0 bg-[#2B8CAE]/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center justify-center gap-2 mb-1">
          <Icon size={24} className="text-[#2B8CAE]" />
          <span className="text-3xl font-bold text-white sm:text-4xl">
            {inView ? count : 0}{value.includes('+') ? '+' : ''}
          </span>
        </div>
      </div>
      <p className="text-sm text-gray-300">{label}</p>
    </motion.div>
  );
};

// ─── Section Badge ────────────────────────────────────────────────────────────
const SectionBadge = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 backdrop-blur-sm mb-4"
  >
    <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
    <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
      {children}
    </span>
  </motion.div>
);

// ─── Section Title ────────────────────────────────────────────────────────────
const SectionTitle = ({
  subtitle,
  title,
  highlight,
  description
}: {
  subtitle: string;
  title: string;
  highlight: string;
  description: string;
}) => (
  <div className="text-center mb-16">
    <SectionBadge>{subtitle}</SectionBadge>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl"
    >
      {title}{" "}
      <span className="text-[#2B8CAE]">{highlight}</span>
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="h-px w-16 bg-linear-to-r from-transparent via-[#2B8CAE] to-transparent mx-auto mb-4"
    />
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.25 }}
      className="max-w-2xl mx-auto text-sm leading-relaxed text-gray-500 sm:text-base"
    >
      {description}
    </motion.p>
  </div>
);

// ─── CTA Button ──────────────────────────────────────────────────────────────
const CTAButton = ({
  to,
  children,
  variant = "primary",
  icon: Icon = ArrowRight
}: {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  icon?: React.ElementType;
}) => (
  <Link to={to}>
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2.5 px-6 py-3.5 font-semibold rounded-xl transition-all duration-300 text-sm sm:text-base ${
        variant === "primary"
          ? "bg-linear-to-r from-[#2B8CAE] to-[#237093] text-white shadow-lg shadow-[#2B8CAE]/30 hover:shadow-[#2B8CAE]/50"
          : "bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20"
      }`}
    >
      {children}
      <Icon className="w-4 h-4" />
    </motion.button>
  </Link>
);

// ─── Video Player ─────────────────────────────────────────────────────────────
const VideoPlayer = ({ src }: { src: string; title: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden border border-gray-100 shadow-2xl group rounded-2xl shadow-gray-300/50 cursor-pointer"
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop={!isPlaying}
        playsInline
        className="object-cover w-full h-72 sm:h-100"
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

      {/* Play/Pause Button */}
      <div className="absolute flex items-center justify-center w-12 h-12 border-2 rounded-full bottom-5 right-5 bg-white/15 backdrop-blur-sm border-white/30 hover:bg-white/25 transition-all duration-300">
        {isPlaying ? (
          <div className="w-3 h-3 flex gap-0.5">
            <div className="w-1 h-full bg-white" />
            <div className="w-1 h-full bg-white" />
          </div>
        ) : (
          <Play className="w-5 h-5 text-white fill-white ml-0.5" />
        )}
      </div>
    </motion.div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTE PRINCIPAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // ─── Effects ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    // Preload video
    const videoElement = document.createElement('video');
    videoElement.src = video;
    videoElement.onloadeddata = () => setIsVideoLoaded(true);
  }, []);

  // ─── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="overflow-x-hidden bg-gray-50">

      {/* ─── Scroll Progress Bar ──────────────────────────────────────────── */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-linear-to-r from-[#2B8CAE] to-[#237093] origin-left"
        style={{ scaleX }}
      />

      {/* ─── HERO SECTION ──────────────────────────────────────────────────── */}
      <section className="relative flex items-center min-h-screen overflow-hidden text-white">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 object-cover w-full h-full"
          >
            <source src={video} type="video/mp4" />
          </video>

          {/* Loading placeholder */}
          {!isVideoLoaded && (
            <div className="absolute inset-0 bg-linear-to-b from-[#0a1a26] to-[#0d1f2d] animate-pulse" />
          )}
        </div>

        {/* Overlay Layers */}
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-[#2B8CAE]/10 via-transparent to-transparent animate-pulse" />

        {/* Tech Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, #2B8CAE 1px, transparent 1px),
              radial-gradient(circle at 80% 50%, #2B8CAE 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Decorative Line */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-transparent via-[#2B8CAE] to-transparent opacity-60" />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl px-6 py-32 mx-auto sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/40 bg-[#2B8CAE]/10 backdrop-blur-sm mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                Comércio e Prestação de Serviços — Angola
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Tecnologia que conecta
              <br />
              sua empresa ao{" "}
              <span className="text-[#2B8CAE] relative inline-block">
                futuro
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-[#2B8CAE]/30 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-xl mb-8 text-base leading-relaxed text-gray-300 sm:text-lg lg:mb-12"
            >
              A SOSOFT oferece soluções tecnológicas inovadoras para automatizar
              processos, fortalecer a sua presença digital e impulsionar o crescimento
              no mercado angolano.
            </motion.p>

            {/* Bullets */}
            <motion.ul
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-8 sm:gap-6 lg:mb-14"
            >
              {BULLETS.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2 text-sm text-gray-300"
                >
                  <CheckCircle className="w-4 h-4 text-[#2B8CAE] shrink-0" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <CTAButton to="/servicos" variant="primary">
                Explorar serviços
              </CTAButton>
              <CTAButton to="/solicitar-servico" variant="secondary">
                Pedir orçamento
              </CTAButton>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
        >
          <span className="text-xs tracking-widest uppercase text-white/40">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-10 bg-linear-to-b from-white/40 to-transparent"
          />
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute hidden w-32 h-32 border rounded-full -right-10 top-20 lg:block border-[#2B8CAE]/20"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute hidden w-20 h-20 border rounded-full -left-10 bottom-20 lg:block border-[#2B8CAE]/20"
        />
      </section>



      {/* ─── SERVICES SECTION ────────────────────────────────────────────── */}
      <Servicos />

      {/* ─── DIFFERENTIALS SECTION ───────────────────────────────────────── */}
      <section className="py-20 bg-white sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Nossas Vantagens"
            title="Por que escolher a"
            highlight="SOSOFT?"
            description="Unimos experiência técnica, inovação constante e compromisso com resultados reais para o seu negócio."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIALS.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="group bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:border-[#2B8CAE]/30 hover:shadow-xl hover:shadow-[#2B8CAE]/8 transition-all duration-400"
                >
                  <div className="w-14 h-14 bg-[#2B8CAE]/10 border border-[#2B8CAE]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#2B8CAE] group-hover:border-[#2B8CAE] transition-all duration-300">
                    <Icon className="w-6 h-6 text-[#2B8CAE] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">
                    {d.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500">
                    {d.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── TECH STACK SECTION ───────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50 sm:py-20">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="Tecnologias"
            title="Nossa"
            highlight="Stack"
            description="Utilizamos as melhores tecnologias do mercado para entregar soluções de alta performance."
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TECH_STACK.map((tech, i) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="group flex flex-col items-center gap-3 p-6 bg-white border border-gray-100 rounded-2xl hover:border-[#2B8CAE]/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="p-3 bg-[#2B8CAE]/5 rounded-xl group-hover:bg-[#2B8CAE]/10 transition-colors duration-300">
                    <Icon className="w-8 h-8 text-[#2B8CAE]" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center">
                    {tech.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── VIDEO SHOWCASE ────────────────────────────────────────────────── */}
      <section className="py-16 bg-white sm:py-20">
        <div className="max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <SectionBadge>Showcase</SectionBadge>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl"
            >
              Tecnologia em{" "}
              <span className="text-[#2B8CAE]">ação</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm text-gray-500"
            >
              Veja como construímos soluções que fazem a diferença no dia a dia.
            </motion.p>
          </div>

          <VideoPlayer src={videogif} title="Tecnologia em ação" />
        </div>
      </section>

      {/* ─── CTA FINAL ─────────────────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden bg-[#0d1f2d] sm:py-28">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-[#2B8CAE]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-150 h-150 bg-[#2B8CAE]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-150 h-150 bg-[#2B8CAE]/5 rounded-full blur-3xl pointer-events-none" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(43, 140, 174, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(43, 140, 174, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#2B8CAE] to-transparent" />

        <div className="relative max-w-4xl px-4 mx-auto text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                Vamos trabalhar juntos
              </span>
            </div>

            <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Pronto para transformar
              <br />
              seu{" "}
              <span className="text-[#2B8CAE]">negócio?</span>
            </h2>

            <p className="max-w-xl mx-auto mb-10 text-sm leading-relaxed text-gray-400 sm:text-base">
              Entre em contacto e descubra como a SOSOFT pode elevar sua empresa
              para o próximo nível tecnológico com soluções inovadoras e personalizadas.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTAButton to="/solicitar-servico" variant="primary">
                Peça um orçamento
              </CTAButton>
              <Link to="/servicos">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/15 text-gray-300 font-semibold rounded-xl hover:border-[#2B8CAE]/50 hover:text-white transition-all duration-300 text-sm sm:text-base"
                >
                  Ver serviços
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
