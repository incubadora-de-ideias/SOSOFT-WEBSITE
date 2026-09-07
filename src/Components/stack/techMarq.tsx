// components/TechMarquee.tsx
import { motion } from "framer-motion";
import {
  Code,
  Cloud,
  Database,
  Bot,
  Globe,
  Server,
  Smartphone,
  Palette,
  Cpu,
  Layers,
  Shield,
  Zap,
  Github,
  Figma,
  Terminal,
  GitBranch,
  Boxes,
  Braces,
  Hexagon,
  Workflow,
  Network,
  Rocket,
  Sparkles,
  type LucideIcon
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES & DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface TechItem {
  icon: LucideIcon;
  label: string;
  color: string;
  gradient: string;
}

const TECH_ITEMS: TechItem[] = [
  { icon: Code, label: "React", color: "#61DAFB", gradient: "from-[#61DAFB] to-[#61DAFB]/50" },
  { icon: Code, label: "Next.js", color: "#000000", gradient: "from-gray-900 to-gray-700" },
  { icon: Cloud, label: "AWS", color: "#FF9900", gradient: "from-[#FF9900] to-[#FF9900]/50" },
  { icon: Database, label: "PostgreSQL", color: "#336791", gradient: "from-[#336791] to-[#336791]/50" },
  { icon: Bot, label: "AI/ML", color: "#00D4FF", gradient: "from-[#00D4FF] to-[#00D4FF]/50" },
  { icon: Globe, label: "Web3", color: "#F6851B", gradient: "from-[#F6851B] to-[#F6851B]/50" },
  { icon: Server, label: "Docker", color: "#2496ED", gradient: "from-[#2496ED] to-[#2496ED]/50" },
  { icon: Smartphone, label: "Mobile", color: "#34A853", gradient: "from-[#34A853] to-[#34A853]/50" },
  { icon: Palette, label: "Figma", color: "#F24E1E", gradient: "from-[#F24E1E] to-[#F24E1E]/50" },
  { icon: Cpu, label: "Node.js", color: "#339933", gradient: "from-[#339933] to-[#339933]/50" },
  { icon: Layers, label: "Microservices", color: "#7B61FF", gradient: "from-[#7B61FF] to-[#7B61FF]/50" },
  { icon: Shield, label: "Security", color: "#00C853", gradient: "from-[#00C853] to-[#00C853]/50" },
  { icon: Zap, label: "Performance", color: "#FFD700", gradient: "from-[#FFD700] to-[#FFD700]/50" },
  { icon: Github, label: "GitHub", color: "#181717", gradient: "from-gray-800 to-gray-600" },
  { icon: Figma, label: "Figma", color: "#F24E1E", gradient: "from-[#F24E1E] to-[#F24E1E]/50" },
  { icon: Terminal, label: "CLI", color: "#00FF00", gradient: "from-[#00FF00] to-[#00FF00]/50" },
  { icon: GitBranch, label: "Git", color: "#F05032", gradient: "from-[#F05032] to-[#F05032]/50" },
  { icon: Boxes, label: "Kubernetes", color: "#326CE5", gradient: "from-[#326CE5] to-[#326CE5]/50" },
  { icon: Braces, label: "TypeScript", color: "#3178C6", gradient: "from-[#3178C6] to-[#3178C6]/50" },
  { icon: Hexagon, label: "Webpack", color: "#8DD6F9", gradient: "from-[#8DD6F9] to-[#8DD6F9]/50" },
  { icon: Workflow, label: "CI/CD", color: "#6C63FF", gradient: "from-[#6C63FF] to-[#6C63FF]/50" },
  { icon: Network, label: "GraphQL", color: "#E10098", gradient: "from-[#E10098] to-[#E10098]/50" },
  { icon: Rocket, label: "Deploy", color: "#FF6B6B", gradient: "from-[#FF6B6B] to-[#FF6B6B]/50" },
  { icon: Sparkles, label: "Innovation", color: "#FFD93D", gradient: "from-[#FFD93D] to-[#FFD93D]/50" },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Single Marquee Row ──────────────────────────────────────────────────────
const MarqueeRow = ({
  items,
  direction = "left",
  speed = 20,
  className = ""
}: {
  items: TechItem[];
  direction?: "left" | "right";
  speed?: number;
  className?: string;
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate items for infinite effect
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        ref={rowRef}
        className="flex gap-8 w-max"
        animate={{
          x: direction === "left" ? ["0%", "-33.33%"] : ["-33.33%", "0%"],
        }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {duplicatedItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={`${item.label}-${index}`}
              className="flex flex-col items-center gap-3 group cursor-pointer"
              whileHover={{ scale: 1.15 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:shadow-2xl relative`}
                style={{
                  boxShadow: `0 4px 20px ${item.color}30`
                }}
              >
                <Icon
                  size={32}
                  className="text-white drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
                />

                {/* Glow Effect */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle, ${item.color}40, transparent 70%)`,
                    filter: "blur(10px)",
                  }}
                />
              </div>
              <span
                className="text-xs font-medium text-gray-400 transition-colors duration-300 group-hover:text-gray-700"
                style={{
                  color: isHovered ? item.color : undefined,
                }}
              >
                {item.label}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

// ─── Tech Marquee Component ──────────────────────────────────────────────────
export default function TechMarquee() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Split items for different rows
  const row1 = TECH_ITEMS.slice(0, 8);
  const row2 = TECH_ITEMS.slice(8, 16);
  const row3 = TECH_ITEMS.slice(16, 24);

  return (
    <div ref={sectionRef} className="relative py-16 overflow-hidden bg-gray-50">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-50 bg-[#2B8CAE]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-200 h-50 bg-[#6C63FF]/5 rounded-full blur-3xl" />
      </div>

      {/* Section Header */}
      <div className="relative text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/20 bg-[#2B8CAE]/5 backdrop-blur-sm mb-4">
            <Sparkles size={14} className="text-[#2B8CAE]" />
            <span className="text-[#2B8CAE] text-xs font-medium tracking-wide uppercase">
              Tech Stack
            </span>
          </span>

          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Tecnologias que <span className="text-[#2B8CAE]">utilizamos</span>
          </h2>

          <p className="mt-3 text-sm text-gray-500 max-w-2xl mx-auto">
            Um ecossistema moderno de ferramentas e frameworks para entregar
            soluções de alta performance.
          </p>
        </motion.div>
      </div>

      {/* Marquee Rows */}
      <div className="relative space-y-6">
        <MarqueeRow items={row1} direction="left" speed={25} />
        <MarqueeRow items={row2} direction="right" speed={30} />
        <MarqueeRow items={row3} direction="left" speed={20} />
      </div>

      {/* Gradient Fades */}
      <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-gray-50 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-gray-50 to-transparent pointer-events-none" />

      {/* Tech Count Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="relative text-center mt-12"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white border border-gray-100 rounded-full shadow-sm">
          <div className="flex -space-x-2">
            {TECH_ITEMS.slice(0, 4).map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-linear-to-br from-[#2B8CAE] to-[#237093] flex items-center justify-center border-2 border-white"
                >
                  <Icon size={14} className="text-white" />
                </div>
              );
            })}
            <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
              <span className="text-xs font-bold text-gray-600">+{TECH_ITEMS.length - 4}</span>
            </div>
          </div>
          <span className="text-sm font-medium text-gray-700">
            {TECH_ITEMS.length} tecnologias no ecossistema
          </span>
        </div>
      </motion.div>
    </div>
  );
}
