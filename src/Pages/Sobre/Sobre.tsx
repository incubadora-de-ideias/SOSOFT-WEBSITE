// pages/Sobre.tsx
import { motion, useScroll, useSpring } from "framer-motion";
import {
  CheckCircle,
  Sparkles,
  Shield,
  Rocket,
  Heart,
  Lightbulb,
  Zap,
  Globe,
} from "lucide-react";
import { useRef } from "react";
import foto2 from "../../assets/foto_sobre2.svg";
import foto3 from "../../assets/foto_sobre3.svg";
import foto4 from "../../assets/foto_sobre4.svg";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES & DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface ValueItem {
  icon: React.ElementType;
  title: string;
  description: string;
  accent: "primary" | "secondary";
}


// Só as duas cores da marca, alternadas — mantém a identidade visual coerente
const VALUES: ValueItem[] = [
  { icon: Lightbulb, title: "Inovação Radical", description: "Não seguimos tendências, criamos o futuro. Desenvolvemos soluções que redefinem o que é possível.", accent: "primary" },
  { icon: Heart, title: "Compromisso Total", description: "Somos parceiros dedicados ao sucesso dos nossos clientes, com suporte personalizado em cada etapa.", accent: "secondary" },
  { icon: Shield, title: "Integridade Digital", description: "Segurança e transparência são pilares fundamentais em todas as nossas soluções e relações.", accent: "primary" },
  { icon: Rocket, title: "Excelência Técnica", description: "Buscamos a perfeição em cada linha de código, garantindo performance e qualidade excepcionais.", accent: "secondary" },
  { icon: Globe, title: "Visão Global", description: "Pensamos localmente com padrões internacionais, conectando Angola ao mundo digital.", accent: "primary" },
  { icon: Zap, title: "Agilidade Extrema", description: "Entregamos valor rapidamente com metodologias ágeis que se adaptam às suas necessidades.", accent: "secondary" },
];



const MISSION_ITEMS = [
  "Modernizar instituições através de plataformas digitais",
  "Promover eficiência e transparência nos serviços",
  "Contribuir para o desenvolvimento tecnológico nacional",
  "Capacitar equipes com ferramentas inovadoras",
  "Criar impacto social através da tecnologia",
];

const AUDIENCE_ITEMS = [
  "Instituições de Ensino",
  "Empresas e organizações públicas",
  "Órgãos da administração central e local",
  "Gestores e técnicos administrativos",
  "Startups e empreendedores",
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Texto em gradiente (marca) ───────────────────────────────────────────────
const GradientText = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent ${className}`}>
    {children}
  </span>
);

// ─── Badge de secção ──────────────────────────────────────────────────────────
const SectionBadge = ({ children, icon: Icon = Sparkles }: { children: React.ReactNode; icon?: React.ElementType }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-4"
  >
    <Icon size={14} className="text-primary" />
    <span className="text-xs font-medium tracking-wide uppercase text-primary">{children}</span>
  </motion.div>
);

// ─── Título de secção ─────────────────────────────────────────────────────────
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

// ─── Figura flutuante — substitui o canvas de partículas ─────────────────────
// Um halo suave + flutuação vertical contínua dão vida à imagem sem o custo
// de recalcular partículas e distâncias em cada frame.
const FloatingFigure = ({
  src,
  alt,
  reverse = false
}: {
  src: string;
  alt: string;
  reverse?: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.94, rotateY: reverse ? -8 : 8 }}
    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    className="flex justify-center"
  >
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <div className="absolute rounded-full -inset-6 bg-primary/10 blur-3xl" />
      <ImageProtetor src={src} alt={alt} className="relative object-contain w-full max-w-sm" />
    </motion.div>
  </motion.div>
);

// ─── Card de valor ────────────────────────────────────────────────────────────
const ValueCard = ({ value, index }: { value: ValueItem; index: number }) => {
  const Icon = value.icon;
  const tile = value.accent === "primary" ? "bg-primary" : "bg-[var(--sosoft-secondary)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="p-8 transition-all duration-300 border bg-card border-border rounded-2xl hover:shadow-lg"
    >
      <div className={`w-14 h-14 rounded-xl ${tile} flex items-center justify-center mb-5`}>
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="mb-2 text-lg font-bold text-foreground">{value.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
    </motion.div>
  );
};

// ─── Lista com check ──────────────────────────────────────────────────────────
const CheckList = ({ items }: { items: string[] }) => (
  <div className="mt-6 space-y-3">
    {items.map((item, index) => (
      <motion.div
        key={item}
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.06 }}
        className="flex items-start gap-3 text-sm text-foreground/90"
      >
        <CheckCircle className="w-5 h-5 mt-0.5 text-primary shrink-0" />
        <span>{item}</span>
      </motion.div>
    ))}
  </div>
);

// ─── Hero ─────────────────────────────────────────────────────────────────────
// Fundo sempre escuro (identidade visual da abertura), tal como na Home.
const HeroSection = () => (
  <section className="relative flex items-center min-h-[65vh] overflow-hidden bg-(--surface-dark)">
    {/* Padrão de grelha sutil — estático, sem custo de JS */}

    <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-primary to-transparent" />
    <div className="absolute rounded-full -top-32 -right-32 w-96 h-96 bg-primary/10 blur-3xl" />
    <div className="absolute rounded-full -bottom-32 -left-32 w-80 h-80 bg-(--sosoft-secondary)/10 blur-3xl" />

    <div className="relative z-10 flex justify-center w-full max-w-5xl px-6 py-24 mx-auto sm:py-28">
      <div className="max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6"
        >
          <Sparkles size={14} className="text-primary" />
          <span className="text-xs font-medium tracking-wide text-white/80">Sobre a SOSOFT</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl"
        >
          Construindo o futuro digital de{" "}
          <GradientText className="inline-block">Angola</GradientText>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto mt-6 text-base leading-relaxed text-gray-300 sm:text-lg"
        >
          A SOSOFT é uma empresa de tecnologia angolana dedicada a transformar
          ideias em soluções digitais inovadoras, conectando negócios ao
          futuro com tecnologia de ponta e expertise local.
        </motion.p>
      </div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
    >
      <span className="text-xs tracking-widest uppercase text-white/30">Explorar</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-px h-8 bg-linear-to-b from-white/40 to-transparent"
      />
    </motion.div>
  </section>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTE PRINCIPAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Sobre() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={heroRef} className="relative overflow-x-hidden bg-background">
      <motion.div className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary" style={{ scaleX }} />

      <HeroSection />

      {/* ─── INTRODUÇÃO ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-background sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <SectionBadge>Quem Somos</SectionBadge>
              <SectionTitle
                title="Impulsionando a transformação digital em"
                highlight="Angola"
                description="O principal objetivo da SOSOFT é impulsionar a transformação digital no sector da educação e da administração pública, criando soluções tecnológicas adaptadas à realidade nacional."
                align="left"
              />
              <CheckList items={MISSION_ITEMS} />
            </motion.div>

            <FloatingFigure src={foto2} alt="Equipa SOSOFT" />
          </div>
        </div>
      </section>

      {/* ─── VALORES ─────────────────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden bg-muted/40 sm:py-28">
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, var(--foreground) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle title="Nossos" highlight="Valores" description="Princípios que guiam nossas ações e decisões diárias." />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value, index) => (
              <ValueCard key={value.title} value={value} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── HISTÓRIA ────────────────────────────────────────────────────── */}
      <section id="historia" className="py-20 bg-background sm:py-28">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            <div className="order-2 lg:order-1">
              <FloatingFigure src={foto3} alt="História da SOSOFT" reverse />
            </div>

            <div className="order-1 lg:order-2">
              <SectionBadge>Nossa História</SectionBadge>
              <SectionTitle
                title="Como tudo"
                highlight="começou"
                description="A SOSOFT nasceu da necessidade de tornar a gestão escolar e institucional mais moderna e eficiente."
                align="left"
              />
              <div className="space-y-4 text-muted-foreground">
                <p className="text-sm leading-relaxed sm:text-base">
                  Durante anos, processos eram realizados manualmente, gerando
                  atrasos, erros e desperdício de recursos. Foi com esta visão
                  que reunimos uma equipa apaixonada por tecnologia e
                  comprometida com a transformação real das instituições
                  angolanas.
                </p>
                <p className="text-sm leading-relaxed sm:text-base">
                  Desde então, temos trabalhado incansavelmente para
                  desenvolver soluções que simplificam e automatizam
                  processos, permitindo que nossos clientes foquem no que
                  realmente importa: seu crescimento e sucesso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PÚBLICO-ALVO ────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/40 sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            <div>
              <SectionBadge>Público-Alvo</SectionBadge>
              <SectionTitle
                title="Para quem são as nossas"
                highlight="soluções"
                description="Os sistemas e plataformas da SOSOFT são desenvolvidos para instituições públicas e privadas que desejam inovar e optimizar a sua gestão."
                align="left"
              />
              <CheckList items={AUDIENCE_ITEMS} />
            </div>

            <FloatingFigure src={foto4} alt="Clientes SOSOFT" />
          </div>
        </div>
      </section>
    </div>
  );
}
