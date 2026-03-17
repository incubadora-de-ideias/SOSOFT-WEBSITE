import { motion, type Transition } from "framer-motion";
import { Target, Eye, Gem } from "lucide-react";

interface Pilar {
  icon: typeof Target;
  titulo: string;
  descricao: string;
  accent: string;
  valores?: string[];
}

const pilares: Pilar[] = [
  {
    icon: Target,
    titulo: "Missão",
    accent: "#2B8CAE",
    descricao:
      "Desenvolver soluções tecnológicas que conectam instituições ao futuro, promovendo inovação, eficiência e impacto social através da excelência em software.",
  },
  {
    icon: Eye,
    titulo: "Visão",
    accent: "#F19209",
    descricao:
      "Ser referência nacional em soluções digitais para educação e gestão institucional, expandindo a nossa actuação para além de Angola com inovação constante.",
  },
  {
    icon: Gem,
    titulo: "Valores",
    accent: "#2B8CAE",
    descricao: "",
    valores: ["Ética", "Inovação", "Compromisso", "Excelência", "Colaboração"],
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay, ease: "easeOut" } as Transition,
});

export default function MissaoVisaoValores() {
  return (
    <section
      className="px-6 py-20 sm:py-28 bg-gray-50"
      id="institucional"
    >
      <div className="max-w-6xl mx-auto">

        {/* Cabeçalho */}
        <div className="text-center mb-14">
          <motion.span
            {...fadeUp(0)}
            className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-3"
          >
            Quem somos
          </motion.span>
          <motion.h2
            {...fadeUp(0.1)}
            className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl"
          >
            Missão, Visão e Valores
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-px w-16 bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent mx-auto mb-4"
          />
          <motion.p
            {...fadeUp(0.2)}
            className="max-w-2xl mx-auto text-sm leading-relaxed text-gray-500 sm:text-base"
          >
            Os pilares que norteiam a nossa actuação e o compromisso com a excelência.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pilares.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.titulo}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.13, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center p-8 text-center transition-all bg-white border border-gray-100 shadow-sm group rounded-2xl hover:shadow-xl hover:shadow-gray-200/60 hover:border-gray-200 duration-400"
              >
                {/* Ícone */}
                <div
                  className="flex items-center justify-center w-16 h-16 mb-6 transition-all duration-300 rounded-2xl group-hover:scale-110"
                  style={{ backgroundColor: `${p.accent}15`, border: `1px solid ${p.accent}20` }}
                >
                  <Icon size={30} style={{ color: p.accent }} />
                </div>

                <h3 className="mb-4 text-lg font-bold text-gray-900">{p.titulo}</h3>

                {p.valores ? (
                  <div className="flex flex-wrap justify-center gap-2">
                    {p.valores.map((v) => (
                      <span
                        key={v}
                        className="px-3 py-1 text-xs font-semibold rounded-full"
                        style={{ backgroundColor: `${p.accent}12`, color: p.accent }}
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-gray-500">{p.descricao}</p>
                )}

                {/* Barra animada */}
                <div className="w-full h-px mt-6 overflow-hidden bg-gray-100 rounded-full">
                  <div
                    className="w-0 h-full transition-all rounded-full group-hover:w-full duration-600"
                    style={{ backgroundColor: p.accent }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}