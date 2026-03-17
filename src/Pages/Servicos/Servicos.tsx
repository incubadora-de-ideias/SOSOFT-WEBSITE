import { motion, type Transition } from "framer-motion";
import { Code, IdCard, Cpu, Cloud, Laptop, Wallpaper, Home, ChevronRight, ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import EquipeReuniao from "../../assets/equipeReuniao.jpeg";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Servico {
  icon: LucideIcon;
  titulo: string;
  descricao: string;
}

interface Recurso {
  titulo: string;
  descricao: string;
  destaque?: boolean;
}

// ─── Dados ────────────────────────────────────────────────────────────────────
const servicos: Servico[] = [
  {
    icon: IdCard,
    titulo: "Criação de Cartões",
    descricao: "Cartões de identificação modernos com integração de códigos QR inteligentes para auto-identificação.",
  },
  {
    icon: Code,
    titulo: "Desenvolvimento e Programação",
    descricao: "Criação e manutenção de plataformas, sistemas e aplicações eficientes e escaláveis.",
  },
  {
    icon: Cpu,
    titulo: "Infraestrutura e Redes",
    descricao: "Implementação e gestão de servidores, redes e ambientes de alto desempenho.",
  },
  {
    icon: Cloud,
    titulo: "Serviços em Nuvem",
    descricao: "Armazenamento seguro, gestão remota e escalabilidade de dados na nuvem.",
  },
  {
    icon: Laptop,
    titulo: "Consultoria e Suporte Técnico",
    descricao: "Diagnóstico, manutenção e suporte especializado em TI para empresas e profissionais.",
  },
  {
    icon: Wallpaper,
    titulo: "Design e Identidade Visual",
    descricao: "Desenvolvimento da identidade visual para marcas que comunicam com impacto.",
  },
];

const recursos: Recurso[] = [
  {
    titulo: "Consultoria Inicial",
    descricao: "Análise aprofundada das necessidades da sua empresa para definir a melhor estratégia tecnológica.",
    destaque: false,
  },
  {
    titulo: "Estratégia Digital",
    descricao: "Planeamento e execução de soluções digitais alinhadas aos objectivos do seu negócio.",
    destaque: true,
  },
  {
    titulo: "Desenvolvimento Ágil",
    descricao: "Entrega incremental com qualidade, transparência e foco em resultados mensuráveis.",
    destaque: false,
  },
  {
    titulo: "Suporte Contínuo",
    descricao: "Acompanhamento pós-entrega garantindo estabilidade, segurança e evolução da solução.",
    destaque: true,
  },
  {
    titulo: "Formação e Capacitação",
    descricao: "Treino das suas equipas para tirar o máximo partido das ferramentas implementadas.",
    destaque: false,
  },
];

// ─── Animações ────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay, ease: "easeOut" } as Transition,
});

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ─── Componente ───────────────────────────────────────────────────────────────
export default function ServicosPage() {
  return (
    <main className="text-gray-800 bg-white mt-14 md:mt-14">

      {/* ── BARRA SUPERIOR ────────────────────────────────────────────────── */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-6 md:px-10 text-white">
        <h1 className="text-base font-semibold tracking-wide md:text-lg">
          Serviços
        </h1>

        <nav className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1.5 hover:text-white/80 transition-colors duration-200">
            <Home size={14} />
            <span>Início</span>
          </Link>
          <ChevronRight size={14} className="text-white/50" />
          <span className="text-white/70">Serviços</span>
        </nav>
      </section>

      {/* ── HERO LATERAL + CARDS ──────────────────────────────────────────── */}
      <section className="grid grid-cols-1 gap-12 px-6 py-20 mx-auto max-w-7xl sm:px-8 lg:px-10 lg:grid-cols-4 lg:gap-16">

        {/* Coluna lateral */}
        <motion.div {...fadeUp(0)} className="lg:col-span-1">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-4">
            O que fazemos
          </span>

          <h2 className="mb-5 text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
            Soluções tecnológicas modernas e eficientes para empresas e profissionais.
          </h2>

          <div className="h-px w-12 bg-gradient-to-r from-[#2B8CAE] to-[#F19209] mb-5" />

          <p className="mb-8 text-sm leading-relaxed text-gray-500">
            A SOSOFT actua no desenvolvimento de soluções digitais, infraestrutura
            tecnológica e identidade visual, garantindo inovação, desempenho e
            confiança para o seu negócio.
          </p>

          <Link to="/solicitar-servico">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-7 py-3 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white text-sm font-semibold rounded-xl shadow-md shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/45 transition-all duration-300"
            >
              Começar agora
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>

        {/* Grid de cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-5 lg:col-span-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {servicos.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.titulo}
                variants={cardReveal}
                whileHover={{ y: -4 }}
                className="group bg-[#0f172a] text-white p-7 rounded-2xl border border-white/5 hover:border-[#2B8CAE]/40 shadow-lg hover:shadow-2xl hover:shadow-[#2B8CAE]/10 transition-all duration-400"
              >
                <div className="w-12 h-12 bg-[#2B8CAE]/15 border border-[#2B8CAE]/20 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#2B8CAE] group-hover:border-[#2B8CAE] transition-all duration-300">
                  <Icon size={22} className="text-[#2B8CAE] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="mb-2 text-sm font-bold leading-snug text-white">
                  {s.titulo}
                </h3>
                <p className="text-xs leading-relaxed text-gray-400">
                  {s.descricao}
                </p>

                {/* Barra accent animada */}
                <div className="h-px mt-5 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-[#2B8CAE] to-[#F19209] transition-all duration-600 rounded-full" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ── DIVISÓRIA ─────────────────────────────────────────────────────── */}
      <div className="h-px mx-6 bg-gradient-to-r from-transparent via-gray-200 to-transparent sm:mx-10" />

      {/* ── SECÇÃO IMAGEM + TEXTO ──────────────────────────────────────────── */}
      <section className="px-6 py-20 mx-auto max-w-7xl sm:px-8 lg:px-10">

        <div className="grid items-center grid-cols-1 gap-10 mb-20 lg:grid-cols-2 lg:gap-16">

          {/* Imagem */}
          <motion.div
            {...fadeUp(0)}
            className="relative overflow-hidden shadow-xl rounded-2xl group"
          >
            <img
              src={EquipeReuniao}
              alt="Equipa SOSOFT em reunião"
              className="object-cover w-full transition-transform duration-700 h-72 sm:h-96 group-hover:scale-105"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 via-transparent to-transparent pointer-events-none" />

            {/* Badge flutuante */}
            <div className="absolute bottom-5 left-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5">
              <p className="text-xs font-semibold text-white">Equipa SOSOFT</p>
              <p className="text-xs text-white/60">Sempre a trabalhar para si</p>
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div {...fadeUp(0.15)}>
            <span className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-4">
              Crescimento Digital
            </span>

            <h2 className="mb-5 text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
              Soluções pensadas para
              o seu{" "}
              <span className="text-[#2B8CAE]">crescimento</span>
            </h2>

            <div className="h-px w-12 bg-gradient-to-r from-[#2B8CAE] to-[#F19209] mb-5" />

            <p className="mb-6 text-sm leading-relaxed text-gray-500">
              O nosso trabalho é meticulosamente elaborado para responder aos
              desafios reais do seu negócio. Combinamos estratégia, tecnologia
              e criatividade para entregar resultados mensuráveis.
            </p>

            <ul className="space-y-3">
              {["Abordagem centrada no cliente", "Entregas no prazo acordado", "Tecnologias modernas e seguras"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-[#2B8CAE]/15 border border-[#2B8CAE]/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2B8CAE]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ── RECURSOS ────────────────────────────────────────────────────── */}
        <div className="mb-12 text-center">
          <motion.span
            {...fadeUp(0)}
            className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-3"
          >
            Como trabalhamos
          </motion.span>

          <motion.h2
            {...fadeUp(0.1)}
            className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl"
          >
            Recursos para{" "}
            <span className="text-[#2B8CAE]">pequenas e médias empresas</span>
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
            className="max-w-xl mx-auto text-sm leading-relaxed text-gray-500"
          >
            Potenciamos o engajamento digital e o crescimento operacional
            com soluções acessíveis e eficazes.
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {recursos.map((r) => (
            <motion.div
              key={r.titulo}
              variants={cardReveal}
              whileHover={{ y: -4 }}
              className={`group p-7 rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-400 ${
                r.destaque
                  ? "bg-[#0f172a] border-white/5 hover:border-[#2B8CAE]/40 text-white"
                  : "bg-white border-gray-100 hover:border-[#2B8CAE]/30 text-gray-800"
              }`}
            >
              <h3 className={`font-bold text-sm mb-3 ${r.destaque ? "text-white" : "text-gray-900"}`}>
                {r.titulo}
              </h3>
              <p className={`text-xs leading-relaxed mb-6 ${r.destaque ? "text-gray-400" : "text-gray-500"}`}>
                {r.descricao}
              </p>

              <Link to="/solicitar-servico">
                <button
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 ${
                    r.destaque
                      ? "bg-[#2B8CAE] text-white hover:bg-[#237093]"
                      : "bg-gray-50 border border-gray-200 text-[#2B8CAE] hover:bg-[#2B8CAE] hover:text-white hover:border-[#2B8CAE]"
                  }`}
                >
                  Contacte-nos
                  <ArrowRight className="w-3 h-3" />
                </button>
              </Link>
            </motion.div>
          ))}

          {/* Card CTA final */}
          <motion.div
            variants={cardReveal}
            whileHover={{ y: -4 }}
            className="group bg-gradient-to-br from-[#2B8CAE] to-[#237093] p-7 rounded-2xl shadow-md hover:shadow-xl hover:shadow-[#2B8CAE]/30 transition-all duration-400 flex flex-col items-center justify-center text-center"
          >
            <div className="flex items-center justify-center w-10 h-10 mb-4 border bg-white/15 border-white/20 rounded-xl">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
            <h3 className="mb-3 text-sm font-bold text-white">Pronto para começar?</h3>
            <p className="mb-5 text-xs leading-relaxed text-white/70">
              Fale connosco e receba uma proposta personalizada.
            </p>
            <Link to="/solicitar-servico">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#2B8CAE] text-xs font-bold rounded-xl hover:bg-gray-50 transition-colors duration-200"
              >
                Iniciar agora
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}