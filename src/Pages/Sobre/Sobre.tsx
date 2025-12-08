import { Home, MoveRight } from "lucide-react";
import foto2 from "../../assets/foto_sobre2.svg";
import foto3 from "../../assets/foto_sobre3.svg";
import foto4 from "../../assets/foto_sobre4.svg";
import ImageProtetor from "../../Components/ImageProtetor/ImageProtector";
import { Link } from "react-router-dom";

export default function Sobre() {
  return (
    <main className="bg-white text-gray-800 mt-14 md:mt-20">
      {/* BARRA SUPERIOR */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-6 md:px-10 text-white">
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
          Sobre a Sosoft
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1 hover:underline">
            <Home size={16} />
            <span>Início</span>
          </Link>
          <MoveRight size={16} className="text-gray-300" />
          <span className="text-gray-200">Sobre a Sosoft</span>
        </div>
      </section>

      {/* INTRODUÇÃO */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* TEXTO */}
        <div>
          <span className="uppercase text-xl tracking-widest primaryColor">
            Quem somos
          </span>

          <h2 className="text-3xl font-bold mt-4 leading-snug">
            Impulsionando a transformação digital em Angola
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed text-xl">
            O principal objetivo da
            <span className="primaryColor font-bold"> SOSOFT </span>é
            impulsionar a transformação digital no sector da educação e da
            administração pública, criando soluções tecnológicas adaptadas à
            realidade nacional.
          </p>

          <ul className="mt-6 space-y-2 text-lg font-medium">
            <li>✔ Modernizar instituições através de plataformas digitais</li>
            <li>✔ Promover eficiência e transparência nos serviços</li>
            <li>✔ Contribuir para o desenvolvimento tecnológico nacional</li>
          </ul>
        </div>

        {/* IMAGEM */}
        <div className="flex justify-center">
          <ImageProtetor
            src={foto2}
            alt="Equipe SOSOFT"
            className="w-full max-w-sm object-contain"
          />
        </div>
      </section>

      {/* HISTÓRIA */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* IMAGEM */}
          <div className="flex justify-center">
            <ImageProtetor
              src={foto3}
              alt="História da SOSOFT"
              className="w-full max-w-sm object-contain"
            />
          </div>

          {/* TEXTO */}
          <div>
            <span className="uppercase text-xl tracking-widest primaryColor">
              Nossa história
            </span>

            <h2 className="text-2xl font-bold mt-4">Como tudo começou</h2>

            <p className="mt-6 text-gray-600 leading-relaxed text-xl">
              A<span className="primaryColor font-bold"> SOSOFT </span>
              nasceu da necessidade de tornar a gestão escolar e institucional
              mais moderna e eficiente. Durante anos, processos eram realizados
              manualmente, gerando atrasos, erros e desperdício de recursos.
            </p>
          </div>
        </div>
      </section>

      {/* PÚBLICO-ALVO + PROPÓSITO */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* TEXTO */}
        <div>
          <span className="uppercase text-xl tracking-widest primaryColor ">
            Público-alvo
          </span>

          <h2 className="text-2xl font-bold mt-4">
            Para quem são nossas soluções
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed text-xl">
            Os sistemas e plataformas da
            <span className="primaryColor font-bold"> SOSOFT </span>
            são voltados para instituições públicas e privadas que desejam
            inovar e otimizar a sua gestão:
          </p>

          <ul className="mt-6 space-y-2 text- font-medium">
            <li>✔ Instituições de Ensino</li>
            <li>✔ Empresas e organizações públicas</li>
            <li>✔ Órgãos da administração central e local</li>
            <li>✔ Gestores e técnicos administrativos</li>
          </ul>
        </div>

        {/* IMAGEM */}
        <div className="flex justify-center">
          <ImageProtetor
            src={foto4}
            alt="Clientes SOSOFT"
            className="w-full max-w-sm object-contain"
          />
        </div>
      </section>

      {/* BLOCO DE REFORÇO (ESTILO CORPORATE) */}
      <section className="w-full bg-[#0f172a] text-white py-24 text-center px-6 border-b border-white/20">
        <h2 className="text-2xl font-bold max-w-3xl mx-auto">
          Mais do que uma empresa de tecnologia, a SOSOFT é um agente de
          transformação digital para Angola.
        </h2>

        <p className="text-gray-300 mt-6 max-w-2xl mx-auto text-base">
          Trabalhamos com foco em inovação, transparência e eficiência,
          construindo um futuro mais moderno, automatizado e inteligente para as
          instituições angolanas.
        </p>

        <button className="px-8 py-3 m-10 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          Fale Conosco
        </button>
      </section>
    </main>
  );
}
