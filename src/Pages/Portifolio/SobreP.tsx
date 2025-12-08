import SobrePort from "../../assets/SOSOFT1.svg";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";

export default function SobreP() {
  return (
    <section className="py-16 md:py-20 px-6 bg-white" id="sobre">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Texto */}
          <div className="lg:w-1/2">
            <div className="mb-8">
              <span className="inline-block px-4 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm font-medium mb-4">
                Sobre Nós
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Conectando Instituições ao{" "}
                <span className="primaryColor">Futuro Digital</span>
              </h2>
            </div>

            <div className="space-y-4 text-gray-600">
              <p className="text-lg leading-relaxed">
                A <span className="font-bold primaryColor">Sosoft</span> é uma
                empresa angolana especializada em desenvolvimento de software,
                com profundo conhecimento do ecossistema tecnológico e das
                necessidades específicas do mercado local.
              </p>

              <p className="leading-relaxed">
                Atuamos com{" "}
                <span className="font-semibold primaryColor">
                  transparência
                </span>
                ,<span className="font-semibold primaryColor"> rigor</span> e
                <span className="font-semibold primaryColor"> ética</span>,
                desenvolvendo soluções sob medida para empresas e instituições
                que buscam inovação, eficiência e crescimento sustentável
                através da transformação digital.
              </p>
            </div>

            {/* Estatísticas */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-2xl font-bold primaryColor mb-1">2+</div>
                <div className="text-sm text-gray-600">Anos de experiência</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-2xl font-bold primaryColor mb-1">20+</div>
                <div className="text-sm text-gray-600">Colaboradores</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-2xl font-bold primaryColor mb-1">10+</div>
                <div className="text-sm text-gray-600">Projetos realizados</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-2xl font-bold primaryColor mb-1">5+</div>
                <div className="text-sm text-gray-600">Setores atendidos</div>
              </div>
            </div>

            {/* Setores */}
            <div className="mt-8">
              <h4 className="font-semibold text-gray-900 mb-3">
                Atuação em múltiplos setores:
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Financeiro
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Público
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Energia
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Telecomunicações
                </span>
                <span className="px-3 py-1 bg-[#2B8CAE]/10 primaryColor rounded-full text-sm">
                  Educação
                </span>
              </div>
            </div>
          </div>

          {/* Imagem */}
          <div className="lg:w-1/2">
            <div className="relative">
              <ImageProtetor
                src={SobrePort}
                alt="Ilustração tecnológica Sosoft"
                className="w-full max-w-lg mx-auto"
              />
              <div className="absolute -bottom-6 -left-6 back-primary text-white p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm">Satisfação do cliente</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}