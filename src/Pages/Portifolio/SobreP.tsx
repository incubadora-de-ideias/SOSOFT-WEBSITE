import { motion, type Transition } from "framer-motion";
import SobrePort from "../../assets/SOSOFT1.svg";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";

interface Stat {
  valor: string;
  label: string;
}

const stats: Stat[] = [
  { valor: "2+",  label: "Anos de experiência" },
  { valor: "10+", label: "Colaboradores" },
  { valor: "10+", label: "Projectos realizados" },
  { valor: "---",   label: "Sectores atendidos" },
];

const sectores = ["Público", "Telecomunicações", "Educação"];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay, ease: "easeOut" } as Transition,
});

export default function SobreP() {
  return (
    <section className="px-6 py-16 bg-white sm:py-24" id="sobre">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">

          {/* ── Texto ─────────────────────────────────────────────────────── */}
          <motion.div {...fadeUp(0)} className="lg:w-1/2">

            {/* Badge */}
            <span className="inline-block px-4 py-1.5 bg-[#2B8CAE]/10 text-[#2B8CAE] rounded-full text-xs font-semibold tracking-wide mb-5">
              Sobre Nós
            </span>

            <h2 className="mb-2 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl">
              Conectando Instituições ao{" "}
              <span className="text-[#2B8CAE]">Futuro Digital</span>
            </h2>

            <div className="h-px w-12 bg-gradient-to-r from-[#2B8CAE] to-[#F19209] mb-6 mt-3" />

            <div className="mb-8 space-y-4 text-sm leading-relaxed text-gray-500">
              <p>
                A <span className="font-bold text-[#2B8CAE]">SOSOFT</span> é uma empresa
                angolana especializada em desenvolvimento de software, com profundo
                conhecimento do ecossistema tecnológico e das necessidades específicas
                do mercado local.
              </p>
              <p>
                Actuamos com{" "}
                <span className="font-semibold text-[#2B8CAE]">transparência</span>,{" "}
                <span className="font-semibold text-[#2B8CAE]">rigor</span> e{" "}
                <span className="font-semibold text-[#2B8CAE]">ética</span>, desenvolvendo
                soluções sob medida para empresas e instituições que buscam inovação,
                eficiência e crescimento sustentável através da transformação digital.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="group p-4 bg-gray-50 border border-gray-100 rounded-xl hover:border-[#2B8CAE]/30 hover:bg-[#2B8CAE]/5 transition-all duration-300"
                >
                  <div className="text-2xl font-bold text-[#2B8CAE] mb-0.5">{s.valor}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Sectores */}
            <div>
              <h4 className="mb-3 text-xs font-semibold tracking-wider text-gray-700 uppercase">
                Actuação em múltiplos sectores
              </h4>
              <div className="flex flex-wrap gap-2">
                {sectores.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 bg-[#2B8CAE]/10 text-[#2B8CAE] rounded-full text-xs font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Imagem ────────────────────────────────────────────────────── */}
          <motion.div
            {...fadeUp(0.15)}
            className="relative lg:w-1/2"
          >
            <div className="relative">
              {/* Blob de fundo decorativo */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2B8CAE]/8 to-[#F19209]/5 rounded-3xl blur-2xl pointer-events-none" />

              <ImageProtetor
                src={SobrePort}
                alt="Ilustração tecnológica SOSOFT"
                className="relative w-full max-w-lg mx-auto drop-shadow-xl"
              />

              {/* Badge flutuante */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white px-5 py-3 rounded-2xl shadow-lg shadow-[#2B8CAE]/30"
              >
                <div className="text-2xl font-bold leading-none">100%</div>
                <div className="text-xs text-white/80 mt-0.5">Satisfação do cliente</div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}