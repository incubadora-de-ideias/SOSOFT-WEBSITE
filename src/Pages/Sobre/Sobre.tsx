import { motion, type Transition, type Variants } from "framer-motion";
import { Home, ChevronRight, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import foto2 from "../../assets/foto_sobre2.svg";
import foto3 from "../../assets/foto_sobre3.svg";
import foto4 from "../../assets/foto_sobre4.svg";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";

// ─── Animation helpers ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" } as Transition,
  }),
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } as const },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } as const },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const missaoItems = [
  "Modernizar instituições através de plataformas digitais",
  "Promover eficiência e transparência nos serviços",
  "Contribuir para o desenvolvimento tecnológico nacional",
];

const publicoItems = [
  "Instituições de Ensino",
  "Empresas e organizações públicas",
  "Órgãos da administração central e local",
  "Gestores e técnicos administrativos",
];

export default function Sobre() {
  return (
    <main className="text-gray-800 bg-white mt-14 md:mt-14">

      {/* ── BARRA SUPERIOR / BREADCRUMB ─────────────────────────────────── */}
      <div className="w-full bg-[#2B8CAE] px-6 md:px-10">
        <div className="flex items-center justify-between text-white h-14">
          <h2 className="text-base font-semibold tracking-wide md:text-lg">
            Sobre a SOSOFT
          </h2>

          <nav className="flex items-center gap-1.5 text-sm text-white/80">
            <Link
              to="/"
              className="flex items-center gap-1 transition-colors duration-200 hover:text-white"
            >
              <Home size={14} />
              <span>Início</span>
            </Link>
            <ChevronRight size={14} className="text-white/50" />
            <span className="text-white/60">Sobre a SOSOFT</span>
          </nav>
        </div>
      </div>

      {/* ── INTRODUÇÃO ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-white sm:py-28">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

            {/* Texto */}
            <div>
              <motion.span
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-4"
              >
                Quem somos
              </motion.span>

              <motion.h2
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mb-5 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl"
              >
                Impulsionando a transformação
                <br />digital em{" "}
                <span className="text-[#2B8CAE]">Angola</span>
              </motion.h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-px w-16 bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent mb-6"
              />

              <motion.p
                variants={fadeUp}
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-sm leading-relaxed text-gray-500 sm:text-base mb-7"
              >
                O principal objetivo da{" "}
                <span className="text-[#2B8CAE] font-semibold">SOSOFT</span>{" "}
                é impulsionar a transformação digital no sector da educação e da
                administração pública, criando soluções tecnológicas adaptadas
                à realidade nacional.
              </motion.p>

              <motion.ul
                variants={fadeUp}
                custom={3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-3"
              >
                {missaoItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#2B8CAE] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Imagem */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <ImageProtetor
                src={foto2}
                alt="Equipa SOSOFT"
                className="object-contain w-full max-w-sm"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── HISTÓRIA ────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

            {/* Imagem */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex justify-center order-2 lg:order-1"
            >
              <ImageProtetor
                src={foto3}
                alt="História da SOSOFT"
                className="object-contain w-full max-w-sm"
              />
            </motion.div>

            {/* Texto */}
            <div className="order-1 lg:order-2">
              <motion.span
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-4"
              >
                A nossa história
              </motion.span>

              <motion.h2
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mb-5 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl"
              >
                Como tudo{" "}
                <span className="text-[#2B8CAE]">começou</span>
              </motion.h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-px w-16 bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent mb-6"
              />

              <motion.p
                variants={fadeUp}
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mb-5 text-sm leading-relaxed text-gray-500 sm:text-base"
              >
                A{" "}
                <span className="text-[#2B8CAE] font-semibold">SOSOFT</span>{" "}
                nasceu da necessidade de tornar a gestão escolar e institucional
                mais moderna e eficiente. Durante anos, processos eram realizados
                manualmente, gerando atrasos, erros e desperdício de recursos.
              </motion.p>

              <motion.p
                variants={fadeUp}
                custom={3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-sm leading-relaxed text-gray-500 sm:text-base"
              >
                Foi com esta visão que reunimos uma equipa apaixonada por
                tecnologia e comprometida com a transformação real das
                instituições angolanas.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PÚBLICO-ALVO ────────────────────────────────────────────────── */}
      <section className="py-20 bg-white sm:py-28">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

            {/* Texto */}
            <div>
              <motion.span
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-4"
              >
                Público-alvo
              </motion.span>

              <motion.h2
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mb-5 text-3xl font-bold leading-snug text-gray-900 sm:text-4xl"
              >
                Para quem são as
                <br />nossas{" "}
                <span className="text-[#2B8CAE]">soluções</span>
              </motion.h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-px w-16 bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent mb-6"
              />

              <motion.p
                variants={fadeUp}
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="text-sm leading-relaxed text-gray-500 sm:text-base mb-7"
              >
                Os sistemas e plataformas da{" "}
                <span className="text-[#2B8CAE] font-semibold">SOSOFT</span>{" "}
                são desenvolvidos para instituições públicas e privadas que
                desejam inovar e optimizar a sua gestão.
              </motion.p>

              <motion.ul
                variants={fadeUp}
                custom={3}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-3"
              >
                {publicoItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#2B8CAE] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Imagem */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <ImageProtetor
                src={foto4}
                alt="Clientes SOSOFT"
                className="object-contain w-full max-w-sm"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── BLOCO FINAL ─────────────────────────────────────────────────── */}
      <section className="w-full bg-[#0f172a] text-white py-20 sm:py-28 relative overflow-hidden">

        {/* Accent top */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent" />

        {/* Blob decorativo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#2B8CAE]/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl px-4 mx-auto text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                Missão SOSOFT
              </span>
            </div>

            <h2 className="mb-6 text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
              Mais do que tecnologia,{" "}
              <span className="text-[#2B8CAE]">somos agentes</span>
              <br />
              de transformação digital em Angola.
            </h2>

            <p className="max-w-xl mx-auto mb-10 text-sm leading-relaxed text-gray-400 sm:text-base">
              Trabalhamos com foco em inovação, transparência e eficiência,
              construindo um futuro mais moderno e inteligente para as
              instituições angolanas.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contacto">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-semibold rounded-xl shadow-lg shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/45 transition-all duration-300 text-sm"
                >
                  Fale Connosco
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
            </motion.div>
        </div>
      </section>
    </main>
  );
}
