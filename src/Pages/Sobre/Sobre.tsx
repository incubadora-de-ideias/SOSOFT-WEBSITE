// pages/Sobre.tsx
import { motion, useScroll, useSpring, useMotionValue } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Home,
  ChevronRight,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Shield,
  Rocket,
  Users,
  Award,
  Clock,
  MapPin,
  Mail,
  Phone,
  Heart,
  Lightbulb,
  Star,
  Zap,
  Globe,
  GraduationCap,
  Building2,
  Code,
  Cloud,
  Figma,
  Github,
  Twitter,
  Linkedin,
  MoveRight,
  Hexagon as HexagonIcon,
  Octagon,
  Triangle,
  Square,
  Diamond,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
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
  gradient: string;
  color: string;
}

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
  tech: string[];
}

interface TeamMember {
  name: string;
  role: string;
  image: string;
  social: { icon: React.ElementType; url: string }[];
}

const VALUES: ValueItem[] = [
  {
    icon: Lightbulb,
    title: "Inovação Radical",
    description: "Não seguimos tendências, criamos o futuro. Desenvolvemos soluções que redefinem o que é possível.",
    gradient: "from-yellow-400 to-orange-500",
    color: "#F59E0B"
  },
  {
    icon: Heart,
    title: "Compromisso Total",
    description: "Somos parceiros dedicados ao sucesso dos nossos clientes, com suporte personalizado em cada etapa.",
    gradient: "from-rose-400 to-red-500",
    color: "#EF4444"
  },
  {
    icon: Shield,
    title: "Integridade Digital",
    description: "Segurança e transparência são pilares fundamentais em todas as nossas soluções e relações.",
    gradient: "from-emerald-400 to-teal-500",
    color: "#10B981"
  },
  {
    icon: Rocket,
    title: "Excelência Técnica",
    description: "Buscamos a perfeição em cada linha de código, garantindo performance e qualidade excepcionais.",
    gradient: "from-purple-400 to-pink-500",
    color: "#8B5CF6"
  },
  {
    icon: Globe,
    title: "Visão Global",
    description: "Pensamos localmente com padrões internacionais, conectando Angola ao mundo digital.",
    gradient: "from-cyan-400 to-blue-500",
    color: "#06B6D4"
  },
  {
    icon: Zap,
    title: "Agilidade Extrema",
    description: "Entregamos valor rapidamente com metodologias ágeis que se adaptam às suas necessidades.",
    gradient: "from-amber-400 to-yellow-500",
    color: "#FBBF24"
  }
];

const TIMELINE: TimelineItem[] = [
  {
    year: "2017",
    title: "Fundação da SOSOFT",
    description: "Nascida da visão de transformar a gestão institucional em Angola através da tecnologia de ponta.",
    icon: Star,
    tech: ["React", "Node.js"]
  },
  {
    year: "2018",
    title: "Primeiro Grande Projeto",
    description: "Lançamento do primeiro sistema de gestão escolar totalmente digital para instituições de ensino.",
    icon: GraduationCap,
    tech: ["Angular", "Firebase"]
  },
  {
    year: "2019",
    title: "Expansão do Portfólio",
    description: "Ampliação dos serviços para incluir infraestrutura de TI e consultoria especializada.",
    icon: Building2,
    tech: ["AWS", "Docker"]
  },
  {
    year: "2020",
    title: "Inovação em Meio à Crise",
    description: "Desenvolvimento de soluções remotas para garantir a continuidade dos serviços durante a pandemia.",
    icon: Cloud,
    tech: ["React Native", "TypeScript"]
  },
  {
    year: "2022",
    title: "Reconhecimento Nacional",
    description: "Premiados como uma das melhores startups de tecnologia de Angola.",
    icon: Award,
    tech: ["Next.js", "GraphQL"]
  },
  {
    year: "2024",
    title: "Futuro Digital",
    description: "Liderando a transformação digital com IA, automação e soluções de próxima geração.",
    icon: Rocket,
    tech: ["AI/ML", "Web3"]
  }
];

const STATS = [
  { icon: Users, value: "150+", label: "Clientes Ativos", color: "#2B8CAE" },
  { icon: Code, value: "450+", label: "Projetos Entregues", color: "#6C63FF" },
  { icon: Award, value: "12", label: "Prêmios Recebidos", color: "#F19209" },
  { icon: Clock, value: "7+", label: "Anos de Experiência", color: "#10B981" }
];

const MISSION_ITEMS = [
  "Modernizar instituições através de plataformas digitais",
  "Promover eficiência e transparência nos serviços",
  "Contribuir para o desenvolvimento tecnológico nacional",
  "Capacitar equipes com ferramentas inovadoras",
  "Criar impacto social através da tecnologia"
];

const AUDIENCE_ITEMS = [
  "Instituições de Ensino",
  "Empresas e organizações públicas",
  "Órgãos da administração central e local",
  "Gestores e técnicos administrativos",
  "Startups e empreendedores"
];

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "João Silva",
    role: "CEO & Fundador",
    image: "https://ui-avatars.com/api/?name=João+Silva&background=2B8CAE&color=fff&size=128",
    social: [
      { icon: Linkedin, url: "#" },
      { icon: Github, url: "#" },
      { icon: Twitter, url: "#" }
    ]
  },
  {
    name: "Maria Santos",
    role: "CTO",
    image: "https://ui-avatars.com/api/?name=Maria+Santos&background=6C63FF&color=fff&size=128",
    social: [
      { icon: Linkedin, url: "#" },
      { icon: Github, url: "#" },
      { icon: Twitter, url: "#" }
    ]
  },
  {
    name: "Carlos Mendes",
    role: "Head of Design",
    image: "https://ui-avatars.com/api/?name=Carlos+Mendes&background=F19209&color=fff&size=128",
    social: [
      { icon: Linkedin, url: "#" },
      { icon: Figma, url: "#" },
      { icon: Twitter, url: "#" }
    ]
  }
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Particle System ──────────────────────────────────────────────────────────
const ParticleSystem = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePosition = useMotionValue({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }> = [];

    const numParticles = 80;
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePosition.set({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height
      });
    };

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    handleResize();

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Mouse interaction
        const mouseX = mousePosition.get().x * canvas.width;
        const mouseY = mousePosition.get().y * canvas.height;
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const force = (200 - dist) / 200 * 0.02;
          p.vx += dx * force * 0.0001;
          p.vy += dy * force * 0.0001;
        }

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(43, 140, 174, ${p.opacity})`;
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx2 = p.x - particles[j].x;
          const dy2 = p.y - particles[j].y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (dist2 < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(43, 140, 174, ${0.1 * (1 - dist2 / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [mousePosition]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

// ─── 3D Floating Shapes ───────────────────────────────────────────────────────
const FloatingShapes = () => {
  const shapes = [
    { Icon: HexagonIcon, size: 60, delay: 0, x: 10, y: 20 },
    { Icon: Triangle, size: 40, delay: 2, x: 85, y: 15 },
    { Icon: Diamond, size: 50, delay: 4, x: 5, y: 70 },
    { Icon: Octagon, size: 35, delay: 1, x: 92, y: 75 },
    { Icon: Square, size: 45, delay: 3, x: 50, y: 5 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {shapes.map(({ Icon, size, delay, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${x}%`, top: `${y}%` }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            opacity: 0.1,
            scale: 1,
            rotate: 360,
            y: [0, -20, 0],
            x: [0, 15, 0]
          }}
          transition={{
            duration: 8 + i * 2,
            delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Icon
            size={size}
            className="text-[#2B8CAE]"
            style={{ opacity: 0.1 }}
          />
        </motion.div>
      ))}
    </div>
  );
};

// ─── Animated Counter ─────────────────────────────────────────────────────────
const AnimatedCounter = ({
  value,
  label,
  icon: Icon,
  color,
  delay = 0
}: {
  value: string;
  label: string;
  icon: React.ElementType;
  color: string;
  delay?: number;
}) => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [count, setCount] = useState(0);
  const target = parseInt(value.replace('+', ''));

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group text-center"
    >
      <div className="relative inline-block mb-2">
        <div
          className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `${color}20` }}
        />
        <div className="relative flex items-center justify-center gap-2">
          <Icon size={24} style={{ color }} />
          <span
            className="text-3xl font-bold sm:text-4xl lg:text-5xl tabular-nums"
            style={{ color }}
          >
            {inView ? count : 0}{value.includes('+') ? '+' : ''}
          </span>
        </div>
      </div>
      <p className="text-sm font-medium text-white/60">{label}</p>
    </motion.div>
  );
};

// ─── Gradient Text ────────────────────────────────────────────────────────────
const GradientText = ({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span className={`bg-gradient-to-r from-[#2B8CAE] via-[#6C63FF] to-[#F19209] bg-clip-text text-transparent ${className}`}>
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
    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/20 bg-[#2B8CAE]/5 backdrop-blur-sm mb-4 group"
  >
    <Icon size={14} className="text-[#2B8CAE] group-hover:rotate-12 transition-transform duration-300" />
    <span className="text-[#2B8CAE] text-xs font-medium tracking-wide uppercase">
      {children}
    </span>
  </motion.div>
);

// ─── Section Title ────────────────────────────────────────────────────────────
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
      className="text-3xl font-bold text-gray-900 sm:text-4xl md:text-5xl"
    >
      {title}{" "}
      <GradientText>{highlight}</GradientText>
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className={`h-px w-16 bg-gradient-to-r from-[#2B8CAE] to-[#6C63FF] ${align === "center" ? "mx-auto" : ""} mt-4 mb-4`}
    />
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 }}
      className={`text-lg leading-relaxed text-gray-500 max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
    >
      {description}
    </motion.p>
  </div>
);

// ─── Value Card ──────────────────────────────────────────────────────────────
const ValueCard = ({ value, index }: { value: ValueItem; index: number }) => {
  const Icon = value.icon;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative p-8 bg-white border border-gray-100 rounded-2xl hover:border-transparent transition-all duration-500 overflow-hidden"
    >
      {/* Gradient Background on Hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${value.color}08, ${value.color}02)`
        }}
      />

      {/* Glow Effect */}
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${value.color}30, ${value.color}10)`,
          filter: "blur(20px)",
        }}
      />

      <div className="relative">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${value.gradient} flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
          <Icon size={24} className="text-white" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>

        {/* Animated Line */}
        <motion.div
          className="mt-4 h-px rounded-full"
          initial={{ width: 0, background: value.color }}
          animate={{ width: isHovered ? "100%" : 0 }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

// ─── Timeline Item ────────────────────────────────────────────────────────────
const TimelineItem = ({ item, index }: { item: TimelineItem; index: number }) => {
  const Icon = item.icon;
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative flex gap-6 group"
    >
      {/* Line connector */}
      {index < TIMELINE.length - 1 && (
        <div className="absolute left-[27px] top-[60px] bottom-0 w-0.5 bg-gradient-to-b from-[#2B8CAE] to-[#6C63FF] opacity-20" />
      )}

      {/* Icon */}
      <div className="relative flex-shrink-0">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#2B8CAE] to-[#237093] flex items-center justify-center shadow-lg shadow-[#2B8CAE]/25 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
          <Icon size={22} className="text-white" />
        </div>
        <motion.div
          className="absolute -inset-1 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "radial-gradient(circle, #2B8CAE40, transparent 70%)" }}
        />
      </div>

      {/* Content */}
      <div className="flex-1 pt-1 pb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="inline-block px-3 py-1 text-xs font-bold text-[#2B8CAE] bg-[#2B8CAE]/10 rounded-full">
            {item.year}
          </span>
          <div className="flex gap-1.5">
            {item.tech.map((tech, i) => (
              <span key={i} className="px-2 py-0.5 text-[10px] font-medium text-gray-500 bg-gray-100 rounded">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
};

// ─── Team Member Card ─────────────────────────────────────────────────────────
const TeamMemberCard = ({ member, index }: { member: TeamMember; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group p-6 bg-white border border-gray-100 rounded-2xl text-center hover:border-[#2B8CAE]/30 hover:shadow-xl transition-all duration-300"
    >
      <div className="relative inline-block mb-4">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#2B8CAE] to-[#6C63FF] rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <img
          src={member.image}
          alt={member.name}
          className="relative w-24 h-24 rounded-full border-4 border-white shadow-lg"
        />
      </div>
      <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
      <p className="text-sm text-[#2B8CAE] font-medium mb-4">{member.role}</p>
      <div className="flex justify-center gap-3">
        {member.social.map((social, i) => {
          const SocialIcon = social.icon;
          return (
            <a
              key={i}
              href={social.url}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-[#2B8CAE] hover:text-white transition-all duration-300"
            >
              <SocialIcon size={16} />
            </a>
          );
        })}
      </div>
    </motion.div>
  );
};

// ─── Animated Background ──────────────────────────────────────────────────────
const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#2B8CAE]/5 rounded-full blur-3xl animate-pulse" />
    <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#6C63FF]/5 rounded-full blur-3xl animate-pulse delay-1000" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#F19209]/5 rounded-full blur-3xl animate-pulse delay-2000" />
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #2B8CAE 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}
    />
  </div>
);

// ─── Hero Section ─────────────────────────────────────────────────────────────
const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMousePosition({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-[#0a1a26] via-[#0d1f2d] to-[#1a2a3a]"
    >
      {/* Particle System */}
      <ParticleSystem />
      <FloatingShapes />

      {/* Dynamic Gradient Orb */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(43, 140, 174, 0.15), transparent 70%)",
          left: `${mousePosition.x * 50}%`,
          top: `${mousePosition.y * 50}%`,
          transform: "translate(-50%, -50%)"
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(43, 140, 174, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(43, 140, 174, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Top Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent" />

      <div className="relative z-10 w-full max-w-7xl px-6 py-20 mx-auto sm:py-24 lg:py-32">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-sm text-white/40 mb-6"
          >
            <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors duration-200">
              <Home size={14} />
              <span>Início</span>
            </Link>
            <ChevronRight size={14} className="text-white/20" />
            <span className="text-white/60">Sobre Nós</span>
          </motion.nav>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 backdrop-blur-sm mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
            <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
              🚀 Inovação e Tecnologia — Angola
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Construindo o
            <br />
            <GradientText className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
              futuro digital
            </GradientText>
            <br />
            de Angola
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-xl mt-6 text-base leading-relaxed text-gray-300 sm:text-lg"
          >
            A SOSOFT é uma empresa de tecnologia angolana dedicada a transformar
            ideias em soluções digitais inovadoras, conectando negócios ao futuro
            com tecnologia de ponta e expertise local.
          </motion.p>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-8 mt-8"
          >
            {[
              { value: "150+", label: "Clientes", color: "#2B8CAE" },
              { value: "450+", label: "Projetos", color: "#6C63FF" },
              { value: "7+", label: "Anos", color: "#F19209" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                className="text-center"
              >
                <div
                  className="text-2xl font-bold sm:text-3xl"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <Link to="/contacto">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-semibold rounded-xl shadow-lg shadow-[#2B8CAE]/30 hover:shadow-[#2B8CAE]/50 transition-all duration-300"
              >
                Fale connosco
                <MoveRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="#historia">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                Nossa história
                <ChevronRight size={18} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
      >
        <span className="text-xs tracking-widest uppercase text-white/30">Explorar</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. MAIN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Sobre() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div className="relative overflow-x-hidden bg-white">
      {/* ─── Scroll Progress ────────────────────────────────────────────── */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-gradient-to-r from-[#2B8CAE] via-[#6C63FF] to-[#F19209] origin-left"
        style={{ scaleX }}
      />

      {/* ─── HERO ────────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ─── STATS ───────────────────────────────────────────────────────── */}
      <section className="relative py-16 bg-[#0d1f2d] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2B8CAE]/5 to-transparent" />
        <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((stat, index) => (
              <AnimatedCounter key={stat.label} {...stat} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── INTRODUÇÃO ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-white sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionBadge>Quem Somos</SectionBadge>
              <SectionTitle
                title="Impulsionando a transformação digital em"
                highlight="Angola"
                description="O principal objetivo da SOSOFT é impulsionar a transformação digital no sector da educação e da administração pública, criando soluções tecnológicas adaptadas à realidade nacional."
                align="left"
              />
              <div className="space-y-3 mt-6">
                {MISSION_ITEMS.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-start gap-3 text-sm text-gray-700 group"
                  >
                    <div className="mt-0.5">
                      <CheckCircle className="w-5 h-5 text-[#2B8CAE] group-hover:scale-110 transition-transform duration-200" />
                    </div>
                    <span className="group-hover:text-gray-900 transition-colors duration-200">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center perspective-500"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#2B8CAE]/20 via-[#6C63FF]/20 to-[#F19209]/20 rounded-3xl blur-2xl animate-pulse" />
                <ImageProtetor
                  src={foto2}
                  alt="Equipa SOSOFT"
                  className="relative object-contain w-full max-w-sm"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── VALUES ──────────────────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden bg-gray-50 sm:py-28">
        <AnimatedBackground />
        <div className="relative max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle
            title="Nossos"
            highlight="Valores"
            description="Princípios que guiam nossas ações e decisões diárias."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value, index) => (
              <ValueCard key={value.title} value={value} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── HISTÓRIA ────────────────────────────────────────────────────── */}
      <section id="historia" className="py-20 bg-white sm:py-28">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotateY: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#6C63FF]/20 via-[#F19209]/20 to-[#2B8CAE]/20 rounded-3xl blur-2xl animate-pulse" />
                <ImageProtetor
                  src={foto3}
                  alt="História da SOSOFT"
                  className="relative object-contain w-full max-w-sm mx-auto"
                />
              </div>
            </motion.div>

            <div className="order-1 lg:order-2">
              <SectionBadge>Nossa História</SectionBadge>
              <SectionTitle
                title="Como tudo"
                highlight="começou"
                description="A SOSOFT nasceu da necessidade de tornar a gestão escolar e institucional mais moderna e eficiente."
                align="left"
              />
              <div className="space-y-4 text-gray-500">
                <p className="text-sm leading-relaxed sm:text-base">
                  Durante anos, processos eram realizados manualmente, gerando
                  atrasos, erros e desperdício de recursos. Foi com esta visão
                  que reunimos uma equipa apaixonada por tecnologia e comprometida
                  com a transformação real das instituições angolanas.
                </p>
                <p className="text-sm leading-relaxed sm:text-base">
                  Desde então, temos trabalhado incansavelmente para desenvolver
                  soluções que simplificam e automatizam processos, permitindo
                  que nossos clientes foquem no que realmente importa: seu
                  crescimento e sucesso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TIMELINE ────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50 sm:py-28">
        <div className="max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle
            title="Nossa"
            highlight="Jornada"
            description="Conheça os marcos que definiram nossa trajetória."
          />

          <div className="space-y-6">
            {TIMELINE.map((item, index) => (
              <TimelineItem key={item.year} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM ────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white sm:py-28">
        <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8">
          <SectionTitle
            title="Conheça nossa"
            highlight="equipe"
            description="Pessoas apaixonadas por tecnologia que fazem a diferença todos os dias."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamMemberCard key={member.name} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── PÚBLICO-ALVO ────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50 sm:py-28">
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
              <div className="space-y-3 mt-6">
                {AUDIENCE_ITEMS.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-start gap-3 text-sm text-gray-700 group"
                  >
                    <div className="mt-0.5">
                      <CheckCircle className="w-5 h-5 text-[#2B8CAE] group-hover:scale-110 transition-transform duration-200" />
                    </div>
                    <span className="group-hover:text-gray-900 transition-colors duration-200">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#F19209]/20 via-[#2B8CAE]/20 to-[#6C63FF]/20 rounded-3xl blur-2xl animate-pulse" />
                <ImageProtetor
                  src={foto4}
                  alt="Clientes SOSOFT"
                  className="relative object-contain w-full max-w-sm"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ───────────────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden bg-[#0d1f2d] sm:py-28">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#2B8CAE]/10 rounded-full blur-3xl" />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#6C63FF]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#F19209]/10 rounded-full blur-3xl" />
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                Missão SOSOFT
              </span>
            </div>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Mais do que tecnologia,{" "}
              <GradientText>somos agentes</GradientText>
              <br />
              de transformação digital em Angola.
            </h2>

            <p className="max-w-xl mx-auto mb-10 text-base leading-relaxed text-gray-400">
              Trabalhamos com foco em inovação, transparência e eficiência,
              construindo um futuro mais moderno e inteligente para as
              instituições angolanas.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contacto">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-semibold rounded-xl shadow-lg shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/45 transition-all duration-300 text-base"
                >
                  Fale connosco
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <Link to="/servicos">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 text-base"
                >
                  Ver serviços
                  <ChevronRight size={18} />
                </motion.button>
              </Link>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-center justify-center gap-4 mt-8 text-sm text-white/40 sm:flex-row">
              <span className="flex items-center gap-2 hover:text-white/60 transition-colors duration-200">
                <Phone size={14} className="text-[#2B8CAE]" />
                +244 942 031 240
              </span>
              <span className="hidden sm:block">•</span>
              <span className="flex items-center gap-2 hover:text-white/60 transition-colors duration-200">
                <Mail size={14} className="text-[#2B8CAE]" />
                geral@sosoft.ao
              </span>
              <span className="hidden sm:block">•</span>
              <span className="flex items-center gap-2 hover:text-white/60 transition-colors duration-200">
                <MapPin size={14} className="text-[#2B8CAE]" />
                Luanda, Angola
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
