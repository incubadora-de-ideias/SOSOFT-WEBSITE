import { motion } from "framer-motion";
import { Code, IdCard, Cpu, Cloud, Laptop, Wallpaper, ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface Servico {
  icon: LucideIcon;
  titulo: string;
  descricao: string;
  accent: "blue" | "orange";
}

const servicos: Servico[] = [
  {
    icon: IdCard,
    titulo: "Criação de Cartões",
    descricao: "Cartões de identificação modernos com QR codes integrados para auto-identificação instantânea.",
    accent: "blue",
  },
  {
    icon: Code,
    titulo: "Desenvolvimento e Programação",
    descricao: "Criação e manutenção de soluções digitais personalizadas e escaláveis para o seu negócio.",
    accent: "orange",
  },
  {
    icon: Cpu,
    titulo: "Infraestrutura e Redes",
    descricao: "A espinha dorsal técnica que suporta todas as operações de TI da sua empresa com fiabilidade.",
    accent: "blue",
  },
  {
    icon: Cloud,
    titulo: "Serviços em Nuvem",
    descricao: "Tecnologias modernas de armazenamento e gestão online para máxima eficiência operacional.",
    accent: "orange",
  },
  {
    icon: Laptop,
    titulo: "Consultoria e Suporte Técnico",
    descricao: "Apoio especializado para resolver problemas de TI de forma rápida, eficiente e duradoura.",
    accent: "blue",
  },
  {
    icon: Wallpaper,
    titulo: "Design e Identidade Visual",
    descricao: "Criação da aparência, percepção e experiência de uma marca que comunica com impacto.",
    accent: "orange",
  },
];

const accentStyles = {
  blue: {
    bg: "bg-[#2B8CAE]/10 group-hover:bg-[#2B8CAE]/20",
    icon: "text-[#2B8CAE]",
    bar: "bg-[#2B8CAE]",
  },
  orange: {
    bg: "bg-[#F19209]/10 group-hover:bg-[#F19209]/20",
    icon: "text-[#F19209]",
    bar: "bg-[#F19209]",
  },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Servicos() {
  return (
    <section className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-3"
          >
            O que fazemos
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl"
          >
            Os nossos{" "}
            <span className="text-[#2B8CAE]">Serviços</span>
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
            Soluções tecnológicas completas para transformar a presença digital
            e operacional da sua empresa.
          </motion.p>
        </div>

        {/* Grid de cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {servicos.map((s) => {
            const Icon = s.icon;
            const styles = accentStyles[s.accent];
            return (
              <motion.div
                key={s.titulo}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className="flex flex-col transition-all bg-white border border-gray-100 shadow-sm group rounded-2xl p-7 hover:shadow-xl hover:shadow-gray-200/60 hover:border-gray-200 duration-400"
              >
                {/* Ícone */}
                <div className={`w-14 h-14 ${styles.bg} rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 flex-shrink-0`}>
                  <Icon size={26} className={styles.icon} />
                </div>

                {/* Texto */}
                <h3 className="mb-2 text-base font-bold leading-snug text-gray-900">
                  {s.titulo}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-gray-500">
                  {s.descricao}
                </p>

                {/* Barra decorativa animada */}
                <div className="h-px mt-5 overflow-hidden bg-gray-100 rounded-full">
                  <div className={`h-full w-0 group-hover:w-full ${styles.bar} transition-all duration-600 rounded-full`} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center mt-14"
        >
          <Link to="/solicitar-servico">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white text-sm font-semibold rounded-xl shadow-md shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/40 transition-all duration-300"
            >
              Ver todos os serviços
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}