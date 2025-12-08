import { Code, IdCard, Cpu, Cloud, Laptop, Wallpaper, Home, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import EquipeReuniao from "../../assets/equipeReuniao.jpeg"

export default function ServicosPage() {
  return (
    <main className="bg-white text-gray-800 mt-14 md:mt-20">
      {/* BARRA SUPERIOR */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-6 md:px-10 text-white">
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
          Serviços
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1 hover:underline">
            <Home size={16} />
            <span>Início</span>
          </Link>
          <MoveRight size={16} className="text-gray-300" />
          <span className="text-gray-200">Serviços</span>
        </div>
      </section>

      {/* CONTEÚDO PRINCIPAL */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-4 gap-14">
        {/* TEXTO LATERAL (IGUAL AO DA IMAGEM) */}
        <div className="lg:col-span-1">
          <span className="uppercase text-xl tracking-widest primaryColor">
            O que fazemos
          </span>

          <h2 className="text-3xl font-bold mt-4 leading-snug">
            Soluções tecnológicas modernas e eficientes para empresas e
            profissionais.
          </h2>

          <p className="text-gray-600 mt-6 text-lg leading-relaxed">
            A SOSOFT atua no desenvolvimento de soluções digitais,
            infraestrutura tecnológica e identidade visual, garantindo inovação,
            desempenho e confiança para o seu negócio.
          </p>

          <button className=" mt-8 px-8 py-3 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            COMEÇAR AGORA
          </button>
        </div>

        {/* CARTÕES (GRADE IGUAL DA IMAGEM) */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1 */}
          <div className="bg-[#0f172a] text-white p-8 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
            <IdCard size={40} className="text-[#2B8CAE] mb-6" />
            <h3 className="text-lg font-bold mb-4">Criação de cartões</h3>
            <p className="text-gray-300 text-sm">
              Criação de cartões de identificação modernos com integração de
              códigos inteligentes.
            </p>
          </div>

          {/* 2 */}
          <div className="bg-[#0f172a] text-white p-8 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
            <Code size={40} className="text-[#2B8CAE] mb-6" />
            <h3 className="text-lg font-bold mb-4">
              Desenvolvimento e Programação
            </h3>
            <p className="text-gray-300 text-sm">
              Criação e manutenção de plataformas, sistemas e aplicações
              eficientes.
            </p>
          </div>

          {/* 3 */}
          <div className="bg-[#0f172a] text-white p-8 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
            <Cpu size={40} className="text-[#2B8CAE] mb-6" />
            <h3 className="text-lg font-bold mb-4">Infraestrutura e Redes</h3>
            <p className="text-gray-300 text-sm">
              Implementação e gestão de servidores, redes e ambientes de alto
              desempenho.
            </p>
          </div>

          {/* 4 */}
          <div className="bg-[#0f172a] text-white p-8 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
            <Cloud size={40} className="text-[#2B8CAE] mb-6" />
            <h3 className="text-lg font-bold mb-4">Serviços em Nuvem</h3>
            <p className="text-gray-300 text-sm">
              Armazenamento seguro, gestão remota e escalabilidade de dados.
            </p>
          </div>

          {/* 5 */}
          <div className="bg-[#0f172a] text-white p-8 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
            <Laptop size={40} className="text-[#2B8CAE] mb-6" />
            <h3 className="text-lg font-bold mb-4">
              Consultoria e Suporte Técnico
            </h3>
            <p className="text-gray-300 text-sm">
              Diagnóstico, manutenção e suporte especializado em TI.
            </p>
          </div>

          {/* 6 */}
          <div className="bg-[#0f172a] text-white p-8 rounded-lg shadow-lg transition-transform hover:-translate-y-1">
            <Wallpaper size={40} className="text-[#2B8CAE] mb-6" />
            <h3 className="text-lg font-bold mb-4">
              Design e Identidade Visual
            </h3>
            <p className="text-gray-300 text-sm">
              Desenvolvimento da identidade visual para marcas e empresas.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* BLOCO SUPERIOR (imagem + texto) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20">
            {/* IMAGEM */}
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src={EquipeReuniao}
                alt="Equipe em reunião"
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXTO LATERAL */}
            <div>
              <span className="uppercase text-lg tracking-widest primaryColor">
                CRESCIMENTO DIGITAL
              </span>

              <p className="text-gray-700 mt-4 leading-relaxed text-base max-w-md">
                Nosso trabalho é meticulosamente elaborado para atender os
                desafios de negócios em questão. Criamos estratégias
                perspicazes.
              </p>
            </div>
          </div>

          {/* TÍTULO */}
          <div className="text-center mb-16">
            <h2 className=" text-xl font-semibold">
              Nossos Centros de Recursos para Pequenas Empresas
            </h2>

            <p className="text-lg text-gray-500 mt-2">
              aumentam o engajamento.
            </p>
          </div>

          {/* GRID DE SERVIÇOS – MESMO PADRÃO DA IMAGEM */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 1 */}
            <div className="bg-[#08c6c1] text-black p-8 rounded-md shadow-lg">
              <h3 className="font-bold mb-3">Consulta</h3>
              <p className="text-sm text-gray-800 mb-6">
                Uma agência de publicidade também chamada de agência de
                comunicação é uma empresa dedicada a usar campanhas
                publicitárias.
              </p>
              <button className="bg-black text-white px-5 py-2 text-sm">
                CONTATE-NOS
              </button>
            </div>

            {/* 2 */}
            <div className="bg-[#0f172a] text-white p-8 rounded-md shadow-lg">
              <h3 className="font-bold mb-3">Estratégia de marca</h3>
              <p className="text-sm text-gray-300 mb-6">
                Uma agência de publicidade também chamada de agência de
                comunicação é uma empresa dedicada a usar campanhas
                publicitárias.
              </p>
              <button className="bg-[#08c6c1] text-black px-5 py-2 text-sm">
                CONTATE-NOS
              </button>
            </div>

            {/* 3 */}
            <div className="bg-[#08c6c1] text-black p-8 rounded-md shadow-lg">
              <h3 className="font-bold mb-3">Anúncio</h3>
              <p className="text-sm text-gray-800 mb-6">
                Uma agência de publicidade também chamada de agência de
                comunicação é uma empresa dedicada a usar campanhas
                publicitárias.
              </p>
              <button className="bg-black text-white px-5 py-2 text-sm">
                CONTATE-NOS
              </button>
            </div>

            {/* 4 */}
            <div className="bg-[#0f172a] text-white p-8 rounded-md shadow-lg">
              <h3 className="font-bold mb-3">Estratégia de marca</h3>
              <p className="text-sm text-gray-300 mb-6">
                Uma agência de publicidade também chamada de agência de
                comunicação é uma empresa dedicada a usar campanhas
                publicitárias.
              </p>
              <button className="bg-[#08c6c1] text-black px-5 py-2 text-sm">
                CONTATE-NOS
              </button>
            </div>

            {/* 5 */}
            <div className="bg-[#08c6c1] text-black p-8 rounded-md shadow-lg">
              <h3 className="font-bold mb-3">Consulta</h3>
              <p className="text-sm text-gray-800 mb-6">
                Uma agência de publicidade também chamada de agência de
                comunicação é uma empresa dedicada a usar campanhas
                publicitárias.
              </p>
              <button className="bg-black text-white px-5 py-2 text-sm">
                CONTATE-NOS
              </button>
            </div>

            {/* 6 - CTA FINAL */}
            <div className="flex flex-col items-center justify-center text-center p-8 border border-gray-200 rounded-md shadow-md">
              <h3 className="font-bold mb-6">COMECE AGORA</h3>

              <button className="bg-[#0f172a] text-white px-6 py-3 tracking-wide text-sm hover:bg-black transition">
                INICIAR
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
