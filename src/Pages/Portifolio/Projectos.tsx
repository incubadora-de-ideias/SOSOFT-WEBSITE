import PortalIPILIcon from "../../assets/Ipil.jpg";
import AcessoETPIcon from "../../assets/acessoetp.png";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";
import { ExternalLink } from "lucide-react";

export default function Projectos() {
  return (
    <section className="px-6 py-16 bg-white md:py-20" id="projectos">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Nossos <span className="primaryColor">Projetos</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Conheça alguns dos projetos inovadores que desenvolvemos para
            transformar instituições através da tecnologia
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Portal IPIL */}
          <div className="overflow-hidden transition-all duration-300 bg-white border border-gray-100 shadow-lg group rounded-xl hover:shadow-2xl">
            <div className="p-8">
              <div className="flex items-center gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#2B8CAE] to-[#2B8CAE]/80 rounded-xl flex items-center justify-center shadow-md">
                    <ImageProtetor
                      src={PortalIPILIcon}
                      alt="Ícone do Portal IPIL"
                      className="object-contain w-16 h-16 p-2"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-gray-900">
                    Portal IPIL
                  </h3>
                  <div className="inline-flex items-center gap-2 text-[#2B8CAE] text-sm font-medium">
                    <span>Plataforma de gestão acadêmica.</span>
                    <a
                      href="https://portal.ipil.ao"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>

              <p className="mb-6 leading-relaxed text-gray-600">
                Plataforma de gestão acadêmica completa do Instituto Politécnico
                Industrial de Luanda, integrando informações acadêmicas,
                administrativas e técnicas em um ambiente digital seguro e
                eficiente.
              </p>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Gestão Acadêmica
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Portal Institucional
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Sistema Integrado
                </span>
              </div>
            </div>

            <div className="px-8 py-4 border-t border-gray-100 bg-gray-50">
              <a
                href="https://portal.ipil.ao"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-medium transition-colors primaryColor hover:primaryColor group-hover:gap-3"
              >
                Ver detalhes do projeto
                <ExternalLink size={18} className="transition-all" />
              </a>
            </div>
          </div>

          {/* Acesso ETP */}
          <div className="overflow-hidden transition-all duration-300 bg-white border border-gray-100 shadow-lg group rounded-xl hover:shadow-2xl">
            <div className="p-8">
              <div className="flex items-center gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#2B8CAE] to-[#2B8CAE]/80 rounded-xl flex items-center justify-center shadow-md">
                    <ImageProtetor
                      src={AcessoETPIcon}
                      alt="Ícone do Acesso ETP"
                      className="object-contain w-16 h-16 p-2"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold text-gray-900">
                    Acesso ETP
                  </h3>
                  <div className="inline-flex items-center gap-2 text-sm font-medium primaryColor">
                    <span>
                      Plataforma de acesso ao Ensino Técnico Profissional
                    </span>
                    <a
                      href="https://acessoetp.ao"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>

              <p className="mb-6 leading-relaxed text-gray-600">
                Acesso ETP, é uma plataforma que permite o acesso ao Ensino
                Técnico Profissioanl, onde alunos vindo do ensino de base
                conseguem concorrer a vagas nas diversas Instituições Públicas
                de forma facíl.
              </p>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Ensino Técnico
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Segurança
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Gestão Educacional
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Integração
                </span>
              </div>
            </div>

            <div className="px-8 py-4 border-t border-gray-100 bg-gray-50">
              <a 
                href="https://acessoetp.ao"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-medium transition-colors primaryColor hover:primaryColor group-hover:gap-3"
              >
                Ver detalhes do projeto
                <ExternalLink size={18} className="transition-all" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
