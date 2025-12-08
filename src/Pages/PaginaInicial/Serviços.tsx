import { Code, IdCard, Cpu, Cloud, Laptop, Wallpaper } from "lucide-react";

export default function Serviços() {
  return (
    <div className="overflow-y-auto sm:overflow-none">
      <div className="flex justify-center items-center mt-10 mb-20">
        <div className="max-w-6xl px-4 w-full">
          {/* Cabeçalho */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos <span className="text-[#2B8CAE]">Serviços</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Oferecemos soluções completas para transformar sua presença
              digital
            </p>
          </div>

          {/* Grid de serviços em 2 colunas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* CARTÃO 1 */}
            <div className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#2B8CAE]/10 rounded-lg flex items-center justify-center">
                    <IdCard size={32} className="text-[#2B8CAE]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Criação de cartões
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Criação de cartões de identificação altamente modernos com
                    códigos QR que se auto identificam.
                  </p>
                </div>
              </div>
            </div>

            {/* CARTÃO 2 */}
            <div className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F19209]/10 rounded-lg flex items-center justify-center">
                    <Code size={32} className="text-[#F19209]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Desenvolvimento e Programação
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Criação e manutenção de soluções digitais personalizadas
                    para seu negócio.
                  </p>
                </div>
              </div>
            </div>

            {/* CARTÃO 3 */}
            <div className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#2B8CAE]/10 rounded-lg flex items-center justify-center">
                    <Cpu size={32} className="text-[#2B8CAE]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Infraestrutura e Redes
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    A espinha dorsal técnica que suporta todas as operações de
                    TI da sua empresa.
                  </p>
                </div>
              </div>
            </div>

            {/* CARTÃO 4 */}
            <div className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F19209]/10 rounded-lg flex items-center justify-center">
                    <Cloud size={32} className="text-[#F19209]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Serviços em nuvem
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Tecnologias modernas de armazenamento e gestão online para
                    seu negócio.
                  </p>
                </div>
              </div>
            </div>

            {/* CARTÃO 5 */}
            <div className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#2B8CAE]/10 rounded-lg flex items-center justify-center">
                    <Laptop size={32} className="text-[#2B8CAE]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Consultoria e Suporte Técnico
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ajudar empresas e pessoas a resolver problemas de TI de
                    forma eficiente.
                  </p>
                </div>
              </div>
            </div>

            {/* CARTÃO 6 */}
            <div className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-[#F19209]/10 rounded-lg flex items-center justify-center">
                    <Wallpaper size={32} className="text-[#F19209]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Design e Identidade Visual
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Criação da aparência, perceção e experiência de uma marca ou
                    serviço.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
