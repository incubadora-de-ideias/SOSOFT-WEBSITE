
import { motion } from "framer-motion";
import {
  ExternalLink,
  Sparkles,
  ArrowRight,
  Users,
  Code,
} from "lucide-react";
import PortalIPILIcon from "../../assets/Ipil.jpg";
import AcessoETPIcon from "../../assets/acessoetp.png";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";
import React from "react";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES & DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface Projeto {
  icon: string;
  alt: string;
  nome: string;
  subtitulo: string;
  descricao: string;
  tags: string[];
  url: string;
  stats?: { label: string; value: string }[];
  year?: string;
  category?: string;
}

const PROJECTOS: Projeto[] = [
  {
    icon: PortalIPILIcon,
    alt: "Ícone do Portal IPIL",
    nome: "Portal IPIL",
    subtitulo: "Plataforma de gestão académica",
    descricao:
      "Plataforma de gestão académica completa do Instituto Politécnico Industrial de Luanda, integrando informações académicas, administrativas e técnicas num ambiente digital seguro e eficiente.",
    tags: ["Gestão Académica", "Portal Institucional", "Sistema Integrado"],
    url: "https://portal.ipil.ao",
    year: "2024",
    category: "Educação",
  },
  {
    icon: AcessoETPIcon,
    alt: "Ícone do Acesso ETP",
    nome: "Acesso ETP",
    subtitulo: "Plataforma de acesso ao Ensino Técnico Profissional",
    descricao:
      "Plataforma que permite o acesso ao Ensino Técnico Profissional, onde alunos vindos do ensino de base conseguem concorrer a vagas nas diversas Instituições Públicas de forma fácil e segura.",
    tags: ["Ensino Técnico", "Segurança", "Gestão Educacional", "Integração"],
    url: "https://acessoetp.ao",
    year: "2024",
    category: "Educação",
  },
  {
    icon: AcessoETPIcon,
    alt: "Ícone do Acesso ETP",
    nome: "SIPE - Sistema Integrado Provincial da Educação",
    subtitulo: "Plataforma de gestão educacional provincial",
    descricao:
      "Plataforma de gestão educacional provincial que integra os dados de todos os alunos e instituições da região e permite a solicitação de seriviços do Gabinete Provincial da Educação.",
    tags: ["Segurança", "Gestão Educacional", "Integração"],
    url: "https://luanda.sipe.ao/",
    year: "2026",
    category: "Educação",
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
    <SectionBadge>O nosso trabalho</SectionBadge>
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

// ─── Project Card ─────────────────────────────────────────────────────────────
const ProjectCard = ({ project, index }: { project: Projeto; index: number }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden bg-card border border-border rounded-2xl hover:border-primary/30 hover:shadow-xl transition-all duration-300"
    >
      {/* Gradient Glow */}
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(43,140,174,0.3), rgba(241,146,9,0.3))",
          filter: "blur(20px)",
        }}
      />

      <div className="relative p-6 sm:p-8">
        {/* Header com Ícone e Categoria */}
        <div className="flex items-start gap-5 mb-6">
          {/* Ícone com gradiente animado */}
          <div className="relative">
            <div className={`w-20 h-20 rounded-xl bg-linear-to-br from-primary to-(--sosoft-secondary) flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
              <ImageProtetor
                src={project.icon}
                alt={project.alt}
                className="object-contain w-12 h-12 p-1"
              />
            </div>
            {project.year && (
              <div className="absolute -top-2 -right-2 px-2 py-0.5 text-[10px] font-bold bg-primary text-white rounded-full">
                {project.year}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                {project.nome}
              </h3>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 p-2 rounded-lg bg-muted/50 text-muted-foreground hover:bg-primary hover:text-white transition-all duration-300"
                aria-label={`Visitar ${project.nome}`}
              >
                <ExternalLink size={16} />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">{project.subtitulo}</p>
            {project.category && (
              <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-medium rounded bg-primary/10 text-primary">
                {project.category}
              </span>
            )}
          </div>
        </div>

        {/* Descrição */}
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          {project.descricao}
        </p>

        {/* Stats */}
        {project.stats && (
          <div className="flex gap-4 mb-6">
            {project.stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  {i === 0 ? <Users size={14} className="text-primary" /> : <Code size={14} className="text-primary" />}
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-medium rounded-full bg-muted/50 text-muted-foreground border border-border/50 transition-all duration-300 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer com Link */}
        <div className="pt-4 border-t border-border/50">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200 group/link"
          >
            <span>Ver Projecto</span>
            <motion.span
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform duration-200" />
            </motion.span>
          </a>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-(--sosoft-secondary)/5 rounded-full blur-2xl pointer-events-none" />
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

export default function Projectos() {
  return (
    <section
      className="relative py-20 overflow-hidden bg-background sm:py-28"
      id="projectos"
    >
      <AnimatedBackground />

      <div className="relative max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        {/* Header */}
        <SectionTitle
          title="Os nossos"
          highlight="Projectos"
          description="Conheça alguns dos projectos inovadores que desenvolvemos para transformar instituições através da tecnologia."
        />

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTOS.map((project, index) => (
            <ProjectCard key={project.nome} project={project} index={index} />
          ))}
        </div>
        {/* Bottom Decorative */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
        </motion.div>
      </div>
    </section>
  );
}
