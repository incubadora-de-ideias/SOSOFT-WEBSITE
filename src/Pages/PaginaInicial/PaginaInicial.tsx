import video from "../../assets/video3.mp4";
import videogif from "../../assets/codeGif.mp4";
import arrow from "../../assets/right-arrow.png";
import Serviços from "./Serviços";
import { Link } from "react-router-dom";

export default function PaginaInicial() {
  return (
    <div className="overflow-x-hidden font-roboto bg-gray-50">
      {/* HERO / CABEÇALHO */}
      <section className="relative h-screen flex items-center text-white">
        {/* Vídeo de fundo */}
        <video
          autoPlay
          muted
          loop
          preload="auto"
          className="absolute w-full h-full object-cover"
        >
          <source src={video} type="video/mp4" />
        </video>

        {/* Overlay para melhorar leitura */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Conteúdo */}
        <div className="relative z-10 px-6 sm:px-20 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Tecnologia que conecta a sua empresa ao{" "}
            <span className="primaryColor">futuro</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-200">
            A SOSOFT oferece soluções tecnológicas inovadoras para automatizar
            processos, fortalecer a sua presença digital e impulsionar o seu
            crescimento no mercado.
          </p>

          <Link to="/Servicos">
            <button className="bg-gradient-to-r from-[#2B8CAE] to-[#237093] mt-10 inline-flex items-center gap-3 px-6 py-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-105">
              Explorar serviços
              <img src={arrow} alt="Seta" className="w-5 animate-moveArrow" />
            </button>
          </Link>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="py-20 bg-gray-50">
        <Serviços />
      </section>

      {/* DIFERENCIAL SOSOFT */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-2xl sm:text-4xl font-bold mb-6">
            Por que escolher a <span className="primaryColor">SOSOFT?</span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Unimos experiência técnica, inovação constante e compromisso com
            resultados reais para o seu negócio.
          </p>

          <div className="grid sm:grid-cols-3 gap-10">
            <div>
              <h3 className="font-bold text-lg mb-2">Soluções modernas</h3>
              <p className="text-gray-600">
                Trabalhamos com tecnologias atualizadas e confiáveis.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Suporte dedicado</h3>
              <p className="text-gray-600">
                Acompanhamento contínuo e personalizado.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Foco em resultados</h3>
              <p className="text-gray-600">
                Entregamos soluções com impacto direto no seu negócio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VÍDEO DIVISÓRIA */}
      <section className="flex justify-center py-16 px-6 bg-white">
        <video
          autoPlay
          muted
          loop
          className="w-full sm:w-3/4 h-96 object-cover rounded-2xl shadow-xl"
        >
          <source src={videogif} type="video/mp4" />
        </video>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gray-50 text-center">
        <h1 className="text-2xl sm:text-4xl font-bold mb-4 primaryColor">
          Pronto para transformar o seu negócio?
        </h1>

        <p className="text-gray-600 max-w-lg mx-auto mb-10">
          Entre em contacto connosco e descubra como a SOSOFT pode elevar a sua
          empresa para o próximo nível tecnológico.
        </p>

        <Link to="/solicitar-servico">
          <button className="bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            Peça um orçamento
            <img
              src={arrow}
              alt="Seta"
              className="inline-block ml-3 w-5 animate-moveArrow"
            />
          </button>
        </Link>
      </section>
    </div>
  );
}
