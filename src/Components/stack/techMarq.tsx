import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiFastify,
  SiLaravel,
  SiPhp,
  SiPython,
  SiMysql,
  SiPrisma,
  SiDocker,
  SiGit,
  SiGithub,
  SiFigma,
  SiGraphql,
} from "react-icons/si";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. DADOS — stack real da empresa, com ícones e cores oficiais de cada marca
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface TechItem {
  icon: IconType;
  label: string;
  color: string; // cor oficial da marca — aplicada só no hover
}

const TECH_ITEMS: TechItem[] = [
  { icon: SiReact, label: "React", color: "#61DAFB" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "#06B6D4" },
  { icon: SiNodedotjs, label: "Node.js", color: "#5FA04E" },
  { icon: SiFastify, label: "Fastify", color: "#000000" },
  { icon: SiLaravel, label: "Laravel", color: "#FF2D20" },
  { icon: SiPhp, label: "PHP", color: "#777BB4" },
  { icon: SiPython, label: "Python", color: "#3776AB" },
  { icon: SiMysql, label: "MySQL", color: "#4479A1" },
  { icon: SiPrisma, label: "Prisma", color: "#2D3748" },
  { icon: SiDocker, label: "Docker", color: "#2496ED" },
  { icon: SiGit, label: "Git", color: "#F05032" },
  { icon: SiGithub, label: "GitHub", color: "#181717" },
  { icon: SiFigma, label: "Figma", color: "#F24E1E" },
  { icon: SiGraphql, label: "GraphQL", color: "#E10098" },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Ícone individual — cinza por padrão, ganha a cor da marca no hover ───────
const TechIcon = ({ item }: { item: TechItem }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center shrink-0 gap-3 px-4 group"
    >
      <div className="flex items-center justify-center transition-all duration-300 border w-16 h-16 rounded-2xl bg-card border-border group-hover:border-transparent group-hover:shadow-lg group-hover:-translate-y-1">
        <Icon
          size={28}
          style={{ color: hovered ? item.color : undefined }}
          className={hovered ? "" : "text-muted-foreground transition-colors duration-300"}
        />
      </div>
      <span className="text-xs font-medium whitespace-nowrap text-muted-foreground">
        {item.label}
      </span>
    </div>
  );
};

// ─── Fila do marquee — animação CSS pura, pausável no hover ──────────────────
const MarqueeRow = ({
  items,
  direction = "left",
  durationSeconds = 32,
}: {
  items: TechItem[];
  direction?: "left" | "right";
  durationSeconds?: number;
}) => {
  const [paused, setPaused] = useState(false);
  // Triplicado para o loop parecer contínuo sem "saltos" visíveis
  const track = [...items, ...items, ...items];

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex w-max"
        style={{
          animationName: direction === "left" ? "marquee-left" : "marquee-right",
          animationDuration: `${durationSeconds}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {track.map((item, i) => (
          <TechIcon key={`${item.label}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. COMPONENTE PRINCIPAL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function TechMarquee() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const half = Math.ceil(TECH_ITEMS.length / 2);
  const row1 = TECH_ITEMS.slice(0, half);
  const row2 = TECH_ITEMS.slice(half);

  return (
    <div ref={sectionRef} className="relative py-16 overflow-hidden bg-muted/40">
      {/* Keyframes do marquee — definidos localmente, sem depender de config extra do Tailwind */}
      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-33.3333%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-33.3333%); }
          to { transform: translateX(0); }
        }
      `}</style>



      {/* Filas do marquee */}
      <div className="relative space-y-6">
        <MarqueeRow items={row1} direction="left" durationSeconds={34} />
        <MarqueeRow items={row2} direction="right" durationSeconds={38} />
      </div>

      {/* Fades nas bordas */}
      <div className="absolute inset-y-0 left-0 z-10 w-16 pointer-events-none bg-linear-to-r from-muted/40 to-transparent sm:w-24" />
      <div className="absolute inset-y-0 right-0 z-10 w-16 pointer-events-none bg-linear-to-l from-muted/40 to-transparent sm:w-24" />
    </div>
  );
}
