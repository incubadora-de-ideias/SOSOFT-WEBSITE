import { motion, type Transition } from "framer-motion";
import { ExternalLink } from "lucide-react";
import PortalIPILIcon from "../../assets/Ipil.jpg";
import AcessoETPIcon from "../../assets/acessoetp.png";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";

interface Projeto {
  icon: string;
  alt: string;
  nome: string;
  subtitulo: string;
  descricao: string;
  tags: string[];
  url: string;
}

const projectos: Projeto[] = [
  {
    icon: PortalIPILIcon,
    alt: "Ícone do Portal IPIL",
    nome: "Portal IPIL",
    subtitulo: "Plataforma de gestão académica.",
    descricao:
      "Plataforma de gestão académica completa do Instituto Politécnico Industrial de Luanda, integrando informações académicas, administrativas e técnicas num ambiente digital seguro e eficiente.",
    tags: ["Gestão Académica", "Portal Institucional", "Sistema Integrado"],
    url: "https://portal.ipil.ao",
  },
  {
    icon: AcessoETPIcon,
    alt: "Ícone do Acesso ETP",
    nome: "Acesso ETP",
    subtitulo: "Plataforma de acesso ao Ensino Técnico Profissional.",
    descricao:
      "Plataforma que permite o acesso ao Ensino Técnico Profissional, onde alunos vindos do ensino de base conseguem concorrer a vagas nas diversas Instituições Públicas de forma fácil e segura.",
    tags: ["Ensino Técnico", "Segurança", "Gestão Educacional", "Integração"],
    url: "https://acessoetp.ao",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.55, delay, ease: "easeOut" } as Transition,
});

export default function Projectos() {
  return (
    <section className="px-6 py-20 bg-white sm:py-28" id="projectos">
      <div className="max-w-6xl mx-auto">

        {/* Cabeçalho */}
        <div className="text-center mb-14">
          <motion.span
            {...fadeUp(0)}
            className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-3"
          >
            O nosso trabalho
          </motion.span>

          <motion.h2
            {...fadeUp(0.1)}
            className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl"
          >
            Os nossos{" "}
            <span className="text-[#2B8CAE]">Projectos</span>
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
            Conheça alguns dos projectos inovadores que desenvolvemos para
            transformar instituições através da tecnologia.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projectos.map((p, i) => (
            <motion.div
              key={p.nome}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.55 }}
              whileHover={{ y: -4 }}
              className="overflow-hidden transition-all bg-white border border-gray-100 shadow-sm group hover:shadow-xl hover:shadow-gray-200/60 hover:border-gray-200 rounded-2xl duration-400"
            >
              <div className="p-7 sm:p-8">

                {/* Header */}
                <div className="flex items-start gap-5 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2B8CAE] to-[#237093] rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                    <ImageProtetor
                      src={p.icon}
                      alt={p.alt}
                      className="object-contain w-10 h-10 p-1"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-1 text-xl font-bold leading-snug text-gray-900">
                      {p.nome}
                    </h3>
                    <div className="inline-flex items-center gap-2">
                      <span className="text-xs leading-snug text-gray-500">
                        {p.subtitulo}
                      </span>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2B8CAE] hover:text-[#237093] transition-colors flex-shrink-0"
                        aria-label={`Visitar ${p.nome}`}
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Descrição */}
                <p className="mb-6 text-sm leading-relaxed text-gray-500">
                  {p.descricao}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#2B8CAE]/10 text-[#2B8CAE] rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="py-4 border-t border-gray-100 px-7 sm:px-8 bg-gray-50/70">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B8CAE] hover:text-[#237093] transition-colors duration-200 group/link"
                >
                  Ver detalhes do projecto
                  <ExternalLink
                    size={15}
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}