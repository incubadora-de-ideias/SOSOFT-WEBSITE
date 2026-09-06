import { motion, type Transition } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Zap, HeartHandshake, TrendingUp, Play } from "lucide-react";
import video from "../../assets/video1.mp4";
import videogif from "../../assets/codeGif.mp4";
import Servicos from "./Serviços";

// ─── Animação de entrada staggerada ───────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: "easeOut" } as Transition,
  }),
};

// ─── Dados dos diferenciais ───────────────────────────────────────────────────
const diferenciais = [
  {
    icon: Zap,
    titulo: "Soluções modernas",
    descricao: "Trabalhamos com tecnologias actualizadas, confiáveis e preparadas para o futuro.",
  },
  {
    icon: HeartHandshake,
    titulo: "Suporte dedicado",
    descricao: "Acompanhamento contínuo e personalizado em todas as fases do projecto.",
  },
  {
    icon: TrendingUp,
    titulo: "Foco em resultados",
    descricao: "Entregamos soluções com impacto directo e mensurável no seu negócio.",
  },
];

export default function PaginaInicial() {
  return (
    <div className="overflow-x-hidden bg-gray-50">

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative flex items-center min-h-screen overflow-hidden text-white">

        {/* Vídeo de fundo */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 object-cover w-full h-full"
        >
          <source src={video} type="video/mp4" />
        </video>

        {/* Overlay em camadas */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Linha accent lateral */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#2B8CAE] to-transparent" />

        {/* Conteúdo */}
        <div className="relative z-10 w-full max-w-6xl px-6 py-32 sm:px-10 lg:px-16">
          <div className="max-w-2xl">

            {/* Badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/40 bg-[#2B8CAE]/10 backdrop-blur-sm mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                Comercio e Prestação de serviços — Angola
              </span>
            </motion.div>

            {/* Título */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-4 text-4xl font-bold leading-tight sm:text-4xl md:text-6xl lg:mb-8"
            >
              Tecnologia que conecta
              <br />a sua empresa ao{" "}
              <span className="text-[#2B8CAE]">futuro</span>
            </motion.h1>

            {/* Descrição */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="max-w-xl mb-4 text-base leading-relaxed text-gray-300 sm:text-lg lg:mb-12"
            >
              A SOSOFT oferece soluções tecnológicas inovadoras para automatizar
              processos, fortalecer a sua presença digital e impulsionar o crescimento
              no mercado.
            </motion.p>

            {/* Bullets rápidos */}
            <motion.ul
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-3 mb-8 sm:flex-row sm:gap-6 lg:mb-14"
            >
              {["Soluções Modernas", "Suporte contínuo", "Soluções Inovadoras"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-[#2B8CAE] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex gap-4 sm:flex-nowrap"
            >
              <Link to="/Servicos">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex text-nowrap items-center gap-2.5 px-4 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-semibold rounded-xl shadow-lg shadow-[#2B8CAE]/30 hover:shadow-[#2B8CAE]/50 transition-all duration-300 text-sm"
                >
                  Explorar serviços
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>

              <Link to="/solicitar-servico">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex animate-pulse text-nowrap items-center gap-2.5 px-4 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 text-sm"
                >
                  Pedir orçamento
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute flex flex-col items-center gap-1 -translate-x-1/2 bottom-8 left-1/2"
        >
          <span className="text-xs tracking-widest uppercase text-white/40">scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── SERVIÇOS ──────────────────────────────────────────────────────── */}
      <Servicos />

      {/* ── DIFERENCIAL SOSOFT ────────────────────────────────────────────── */}
      <section className="py-20 bg-white sm:py-28">
        <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">

          <div className="text-center mb-14">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-3"
            >
              As nossas vantagens
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl"
            >
              Por que escolher a{" "}
              <span className="text-[#2B8CAE]">SOSOFT?</span>
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="h-px w-16 bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent mx-auto mb-4"
            />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="max-w-2xl mx-auto text-sm leading-relaxed text-gray-500 sm:text-base"
            >
              Unimos experiência técnica, inovação constante e compromisso com
              resultados reais para o seu negócio.
            </motion.p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {diferenciais.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.titulo}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="group bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:border-[#2B8CAE]/30 hover:shadow-lg hover:shadow-[#2B8CAE]/8 transition-all duration-400"
                >
                  <div className="w-12 h-12 bg-[#2B8CAE]/10 border border-[#2B8CAE]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#2B8CAE] group-hover:border-[#2B8CAE] transition-all duration-300">
                    <Icon className="w-5 h-5 text-[#2B8CAE] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="mb-2 text-base font-bold text-gray-900">
                    {d.titulo}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500">
                    {d.descricao}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VÍDEO SHOWCASE ────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-5xl px-4 mx-auto sm:px-6 lg:px-8">

          <div className="mb-10 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl"
            >
              Tecnologia em{" "}
              <span className="text-[#2B8CAE]">acção</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm text-gray-500"
            >
              Veja como construímos soluções que fazem a diferença.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden border border-gray-100 shadow-2xl group rounded-2xl shadow-gray-300/50"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="object-cover w-full h-72 sm:h-96"
            >
              <source src={videogif} type="video/mp4" />
            </video>

            {/* Overlay subtil */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            {/* Play icon decorativo */}
            <div className="absolute flex items-center justify-center w-10 h-10 border rounded-full bottom-5 right-5 bg-white/15 backdrop-blur-sm border-white/25">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA FINAL ─────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 bg-[#0d1f2d] relative overflow-hidden">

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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#2B8CAE]/30 bg-[#2B8CAE]/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE] animate-pulse" />
              <span className="text-[#7ecce8] text-xs font-medium tracking-wide">
                Vamos trabalhar juntos
              </span>
            </div>

            <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Pronto para transformar
              <br />o seu{" "}
              <span className="text-[#2B8CAE]">negócio?</span>
            </h2>

            <p className="max-w-xl mx-auto mb-10 text-sm leading-relaxed text-gray-400 sm:text-base">
              Entre em contacto e descubra como a SOSOFT pode elevar a sua empresa
              para o próximo nível tecnológico.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/solicitar-servico">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-semibold rounded-xl shadow-lg shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/45 transition-all duration-300 text-sm"
                >
                  Peça um orçamento
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>

              <Link to="/Servicos">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-white/15 text-gray-300 font-semibold rounded-xl hover:border-[#2B8CAE]/50 hover:text-white transition-all duration-300 text-sm"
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
