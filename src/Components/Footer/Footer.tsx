
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Shield,
  FileText,
  ArrowUpRight,
  Github,
  Youtube,
  Twitter,
  Send,
  Clock,
  Award,
  Users,
  Zap,
  Briefcase,
  Eye,
  Home,
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import RotaLogo from "../../Hooks/RotaLogoFt";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. DADOS ESTÁTICOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const NAVIGATION_LINKS = [
  { name: "Início", path: "/", icon: Home },
  { name: "Sobre Nós", path: "/sobre", icon: Users },
  { name: "Serviços", path: "/servicos", icon: Briefcase },
  { name: "Portfólio", path: "/portfolio", icon: Award },
];

const SERVICES = [
  "Desenvolvimento Web e Mobile",
  "Criação de Cartões de Identificação",
  "Infraestrutura e Redes",
  "Serviços em Nuvem",
  "Consultoria e Suporte Técnico",
  "Design e Identidade Visual",
  "Inteligência Artificial",
  "Segurança da Informação",
];

const SOCIAL_LINKS = [
  { icon: Facebook, label: "Facebook", url: "#", color: "#1877f2" },
  { icon: Instagram, label: "Instagram", url: "#", color: "#e4405f" },
  { icon: Linkedin, label: "LinkedIn", url: "#", color: "#0a66c2" },
  { icon: Github, label: "GitHub", url: "#", color: "#333" },
  { icon: Youtube, label: "YouTube", url: "#", color: "#ff0000" },
  { icon: Twitter, label: "Twitter", url: "#", color: "#1da1f2" },
];

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Telefone",
    value: "+244 942 031 240",
    href: "tel:+244942031240",
    description: "Disponível das 8h às 18h"
  },
  {
    icon: Mail,
    label: "Email",
    value: "geral@sosoft.ao",
    href: "mailto:geral@sosoft.ao",
    description: "Respondemos em até 24h"
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "R. Gregório José Mendes, Vila Alice — Luanda",
    href: null,
    description: "Luanda, Angola"
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Segunda a Sexta, 8h - 18h",
    href: null,
    description: "Atendimento presencial e remoto"
  },
];

const QUICK_ACTIONS = [
  { icon: Zap, label: "Solicitar Serviço", path: "/solicitar-servico", variant: "primary" },
  { icon: Eye, label: "Ver Portfólio", path: "/portfolio", variant: "secondary" },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES INTERNOS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Social Icon ──────────────────────────────────────────────────────────────
const SocialIcon = ({
  icon: Icon,
  label,
  url,
  color,
}: {
  icon: React.ElementType;
  label: string;
  url: string;
  color: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -2 }}
      className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:border-transparent transition-all duration-300 group"
      style={{
        background: isHovered ? color : undefined,
        borderColor: isHovered ? color : undefined,
        boxShadow: isHovered ? `0 0 30px ${color}30` : undefined,
      }}
    >
      <Icon
        size={17}
        className="relative z-10 transition-all duration-300 text-white/60 group-hover:text-white"
        style={{
          transform: isHovered ? "scale(1.15)" : "scale(1)",
        }}
      />
      {isHovered && (
        <motion.span
          layoutId="socialGlow"
          className="absolute inset-0 rounded-xl"
          style={{ background: `radial-gradient(circle, ${color}40, transparent 70%)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.a>
  );
};

// ─── Footer Link ──────────────────────────────────────────────────────────────
const FooterLink = ({
  to,
  children,
  icon: Icon,
}: {
  to: string;
  children: React.ReactNode;
  icon?: React.ElementType;
}) => (
  <motion.li whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
    <Link
      to={to}
      className="group flex items-center gap-2 text-sm text-white/50 hover:text-white transition-all duration-200"
    >
      {Icon && <Icon size={14} className="text-primary/50 group-hover:text-primary transition-colors duration-200" />}
      <span>{children}</span>
      <ArrowUpRight
        size={12}
        className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-primary"
      />
    </Link>
  </motion.li>
);

// ─── Contact Item ─────────────────────────────────────────────────────────────
const ContactItem = ({
  icon: Icon,
  label,
  value,
  href,
  description,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href: string | null;
  description?: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const content = (
    <div
      className="flex items-start gap-4 group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 transition-all duration-300 shrink-0"
        style={{
          background: isHovered ? "rgba(43, 140, 174, 0.15)" : undefined,
          borderColor: isHovered ? "#2B8CAE" : undefined,
        }}
      >
        <Icon
          size={16}
          className="transition-all duration-300"
          style={{
            color: isHovered ? "#2B8CAE" : "rgba(255,255,255,0.6)",
          }}
        />
      </div>
      <div>
        <p className="text-xs text-white/40 font-medium mb-0.5 uppercase tracking-wider">
          {label}
        </p>
        <p
          className="text-sm leading-snug transition-colors duration-200"
          style={{
            color: isHovered ? "white" : "rgba(255,255,255,0.7)",
          }}
        >
          {value}
        </p>
        {description && (
          <p className="text-xs text-white/30 mt-0.5">{description}</p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <motion.a
        key={label}
        href={href}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </motion.a>
    );
  }

  return <motion.div key={label}>{content}</motion.div>;
};

// ─── Newsletter ──────────────────────────────────────────────────────────────
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail("");
    }
  };

  return (
    <div className="mt-8 lg:mt-0">
      <h3 className="mb-4 text-xs font-semibold tracking-widest uppercase text-white/40">
        Newsletter
      </h3>
      <p className="text-sm text-white/50 mb-4">
        Receba as últimas novidades e atualizações
      </p>
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Seu melhor email"
          className={`w-full px-4 py-3 pr-12 text-sm text-white bg-white/5 border rounded-xl focus:outline-none transition-all duration-300 placeholder:text-white/30 ${isFocused ? "border-primary ring-2 ring-primary/20" : "border-white/10"
            }`}
          required
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg bg-linear-to-r from-primary to-(--sosoft-secondary) text-white hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
        >
          <Send size={15} />
        </motion.button>
      </form>
      {isSubmitted && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-2 text-xs text-primary"
        >
          ✓ Obrigado por se inscrever!
        </motion.p>
      )}
    </div>
  );
};

// ─── Quick Actions ────────────────────────────────────────────────────────────
const QuickActions = () => (
  <div className="flex flex-wrap gap-3 mt-6">
    {QUICK_ACTIONS.map((action) => (
      <Link key={action.label} to={action.path}>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${action.variant === "primary"
              ? "bg-linear-to-r from-primary to-(--sosoft-secondary) text-white shadow-lg shadow-primary/25 hover:shadow-primary/40"
              : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
            }`}
        >
          <action.icon size={16} />
          {action.label}
        </motion.button>
      </Link>
    ))}
  </div>
);

// ─── Back to Top ──────────────────────────────────────────────────────────────
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
      transition={{ duration: 0.3 }}
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-linear-to-r from-primary to-(--sosoft-secondary) text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 flex items-center justify-center ${isVisible ? "pointer-events-auto" : "pointer-events-none"
        }`}
    >
      <ArrowUpRight size={20} className="-rotate-45" />
    </motion.button>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTE PRINCIPAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Footer() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <footer className="relative bg-linear-to-b from-[#0a1a26] to-[#0d1f2d] text-white overflow-hidden">
      <BackToTop />

      {/* ─── Background Effects ──────────────────────────────────────────────── */}

      {/* Animated gradient orbs */}
      <div
        className="absolute -top-40 -right-40 w-150 h-150 rounded-full blur-[100px] pointer-events-none transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle, rgba(43, 140, 174, 0.08), transparent 70%)`,
          transform: `translate(${(mousePosition.x - 50) * 0.02}px, ${(mousePosition.y - 50) * 0.02}px)`,
        }}
      />

      <div
        className="absolute -bottom-40 -left-40 w-125 h-125 rounded-full blur-[100px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, rgba(43, 140, 174, 0.05), transparent 70%)`,
          transform: `translate(${(mousePosition.x - 50) * -0.02}px, ${(mousePosition.y - 50) * -0.02}px)`,
        }}
      />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 rounded-full blur-[120px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, rgba(108, 99, 255, 0.05), transparent 70%)`,
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(43, 140, 174, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(43, 140, 174, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top accent line with animation */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, #2B8CAE, transparent)",
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* ─── Main Content ────────────────────────────────────────────────────── */}

      <div className="relative px-6 py-16 mx-auto max-w-7xl sm:px-8 lg:px-10 lg:py-20">
        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Col 1 - Brand */}
          <div className="lg:col-span-4">
            <RotaLogo />

            <p className="max-w-sm mt-5 text-sm leading-relaxed text-white/50">
              Empresa de tecnologia angolana especializada em soluções inovadoras
              que transformam desafios do dia a dia em oportunidades digitais para
              empresas e instituições.
            </p>

            {/* Quick Actions */}
            <QuickActions />

            {/* Social Links */}
            <div className="flex flex-wrap gap-3 mt-6">
              {SOCIAL_LINKS.map((social) => (
                <SocialIcon key={social.label} {...social} />
              ))}
            </div>
          </div>

          {/* Col 2 - Navegação */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-5 text-xs font-semibold tracking-widest uppercase text-white/40">
              Navegação
            </h3>
            <ul className="space-y-2.5">
              {NAVIGATION_LINKS.map((link) => (
                <FooterLink key={link.name} to={link.path} icon={link.icon}>
                  {link.name}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Col 3 - Serviços */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-semibold tracking-widest uppercase text-white/40">
              Serviços
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <FooterLink key={service} to="/servicos">
                  {service}
                </FooterLink>
              ))}
            </ul>
          </div>

          {/* Col 4 - Contacto + Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-semibold tracking-widest uppercase text-white/40">
              Contacto
            </h3>
            <div className="space-y-4">
              {CONTACT_ITEMS.map((item) => (
                <ContactItem key={item.label} {...item} />
              ))}
            </div>

            <Newsletter />
          </div>
        </div>

        {/* ─── Bottom Bar ────────────────────────────────────────────────────── */}

        <motion.div
          className="mt-16 pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-white/40">
              © {currentYear} SOSOFT. Todos os direitos reservados.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/politica-privacidade"
                className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors duration-200 group"
              >
                <Shield size={14} className="text-primary group-hover:scale-110 transition-transform duration-200" />
                Política de Privacidade
              </Link>
              <Link
                to="/termos-uso"
                className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors duration-200 group"
              >
                <FileText size={14} className="text-primary group-hover:scale-110 transition-transform duration-200" />
                Termos de Uso
              </Link>
              <span className="text-xs text-white/20">|</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
