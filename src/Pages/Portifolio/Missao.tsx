import { Target, Eye, Gem } from "lucide-react";

export default function MissaoVisaoValores() {
  return (
    <section className="py-16 md:py-20 px-6 bg-gradient-to-b from-gray-50 to-white" id="institucional">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Missão, Visão e Valores
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Os pilares que norteiam nossa atuação e compromisso com a excelência
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Missão */}
          <div className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
            <div className="w-20 h-20 bg-[#2B8CAE]/10 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
              <Target size={40} className="text-[#2B8CAE]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Missão</h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Desenvolver soluções tecnológicas que conectam instituições ao futuro, 
              promovendo inovação, eficiência e impacto social através da excelência em software.
            </p>
          </div>

          {/* Visão */}
          <div className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
            <div className="w-20 h-20 bg-[#F19209]/10 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
              <Eye size={40} className="text-[#F19209]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Visão</h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Ser referência nacional em soluções digitais para educação e gestão 
              institucional, expandindo nossa atuação para além de Angola com inovação constante.
            </p>
          </div>

          {/* Valores */}
          <div className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
            <div className="w-20 h-20 bg-[#2B8CAE]/10 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
              <Gem size={40} className="text-[#2B8CAE]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Valores</h3>
            <div className="space-y-3">
              <p className="text-gray-600 text-center leading-relaxed">
                <span className="font-semibold primaryColor">Ética</span>, 
                <span className="font-semibold primaryColor"> inovação</span>, 
                <span className="font-semibold primaryColor"> compromisso</span>, 
                <span className="font-semibold primaryColor"> excelência</span> e 
                <span className="font-semibold primaryColor"> colaboração </span> 
                são os pilares que sustentam nossa atuação diária.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}