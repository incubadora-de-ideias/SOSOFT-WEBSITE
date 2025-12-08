import PortalIPILIcon from "../../assets/Ipil.jpg";
import AcessoETPIcon from "../../assets/acessoetp.png";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";
import { ExternalLink } from "lucide-react";

export default function Projectos() {
  return (
    <section className="py-16 md:py-20 px-6 bg-white" id="projectos">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Nossos <span className="primaryColor">Projetos</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conheça alguns dos projetos inovadores que desenvolvemos para
            transformar instituições através da tecnologia
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Portal IPIL */}
          <div className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
            <div className="p-8">
              <div className="flex items-center gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#2B8CAE] to-[#2B8CAE]/80 rounded-xl flex items-center justify-center shadow-md">
                    <ImageProtetor
                      src={PortalIPILIcon}
                      alt="Ícone do Portal IPIL"
                      className="w-16 h-16 object-contain p-2"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Portal IPIL
                  </h3>
                  <div className="inline-flex items-center gap-2 text-[#2B8CAE] text-sm font-medium">
                    <span>Sistema Institucional</span>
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

              <p className="text-gray-600 leading-relaxed mb-6">
                Plataforma institucional completa do Instituto Politécnico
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

            <div className="px-8 py-4 bg-gray-50 border-t border-gray-100">
              <button className="primaryColor font-medium hover:primaryColor transition-colors flex items-center gap-2 group-hover:gap-3">
                Ver detalhes do projeto
                <ExternalLink size={18} className="transition-all" />
              </button>
            </div>
          </div>

          {/* Acesso ETP */}
          <div className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
            <div className="p-8">
              <div className="flex items-center gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#2B8CAE] to-[#2B8CAE]/80 rounded-xl flex items-center justify-center shadow-md">
                    <ImageProtetor
                      src={AcessoETPIcon}
                      alt="Ícone do Acesso ETP"
                      className="w-16 h-16 object-contain p-2"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Acesso ETP
                  </h3>
                  <div className="inline-flex items-center gap-2 primaryColor text-sm font-medium">
                    <span>Sistema de Autenticação</span>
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

              <p className="text-gray-600 leading-relaxed mb-6">
                Sistema de autenticação e gestão avançado para instituições de
                ensino técnico-profissional, promovendo integração digital
                completa, segurança de dados e eficiência operacional em larga
                escala.
              </p>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Autenticação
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

            <div className="px-8 py-4 bg-gray-50 border-t border-gray-100">
              <button className="primaryColor font-medium hover:primaryColor transition-colors flex items-center gap-2 group-hover:gap-3">
                Ver detalhes do projeto
                <ExternalLink size={18} className="transition-all" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}