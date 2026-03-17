import { motion, type Transition } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Servicos } from "../../Data/ServicosESolucoes/ServicosESolucoes";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay, ease: "easeOut" } as Transition,
});

export default function ServicosESolucoes() {
  return (
    <section
      className="px-6 py-20 sm:py-28 bg-gray-50"
      id="servicos"
    >
      <div className="max-w-6xl mx-auto">

        {/* Cabeçalho */}
        <div className="text-center mb-14">
          <motion.span
            {...fadeUp(0)}
            className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-3"
          >
            O que oferecemos
          </motion.span>

          <motion.h2
            {...fadeUp(0.1)}
            className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl"
          >
            Serviços e{" "}
            <span className="text-[#2B8CAE]">Soluções</span>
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
            Portfólio completo de serviços tecnológicos para impulsionar a
            transformação digital da sua empresa com qualidade e inovação.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {Servicos.map((servico, index) => (
            <motion.div
              key={index}
              variants={cardReveal}
              whileHover={{ y: -5 }}
              className="transition-all bg-white border border-gray-100 shadow-sm group p-7 hover:shadow-xl hover:shadow-gray-200/60 hover:border-gray-200 rounded-2xl duration-400"
            >
              {/* Ícone */}
              <div
                className="flex items-center justify-center mb-5 transition-all duration-300 w-14 h-14 rounded-2xl"
                style={{ backgroundColor: `${servico.color}15` }}
              >
                <servico.icon
                  size={26}
                  style={{ color: servico.color }}
                />
              </div>

              <h3 className="mb-2 text-base font-bold leading-snug text-gray-900">
                {servico.title}
              </h3>

              <p className="text-sm leading-relaxed text-gray-500">
                {servico.desc}
              </p>

              {/* Barra animada */}
              <div className="h-px mt-5 overflow-hidden bg-gray-100 rounded-full">
                <div
                  className="w-0 h-full transition-all rounded-full group-hover:w-full duration-600"
                  style={{ backgroundColor: servico.color }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          {...fadeUp(0.2)}
          className="text-center mt-14"
        >
          <p className="mb-5 text-sm text-gray-500">
            Precisa de uma solução personalizada para o seu negócio?
          </p>
          <Link to="/solicitar-servico">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white text-sm font-semibold rounded-xl shadow-md shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/45 transition-all duration-300"
            >
              Fale com os nossos especialistas
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}