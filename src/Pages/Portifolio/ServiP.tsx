import { Servicos } from "../../Data/ServicosESolucoes/ServicosESolucoes";

export default function ServicosESolucoes() {
  return (
    <section
      className="py-16 md:py-20 px-6 bg-gradient-to-b from-white to-gray-50"
      id="servicos"
    >
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-[#2B8CAE]/10 text-[#2B8CAE] rounded-full text-sm font-medium mb-4">
            O que oferecemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Serviços e <span className="text-[#2B8CAE]">Soluções</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Oferecemos um portfólio completo de serviços tecnológicos para
            impulsionar sua transformação digital com qualidade e inovação.
          </p>
        </div>

        {/* Grid de Serviços */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Servicos.map((servico, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${servico.color}15` }}
                >
                  <servico.icon size={28} style={{ color: servico.color }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {servico.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {servico.desc}
                  </p>
                </div>
              </div>

              {/* Linha decorativa */}
              <div
                className="h-1 w-0 group-hover:w-full transition-all duration-300"
                style={{ backgroundColor: servico.color }}
              ></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Precisa de uma solução personalizada para seu negócio?
          </p>
          <a href="#contacto">
            <button className="px-8 py-3 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              Fale com nossos especialistas
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
