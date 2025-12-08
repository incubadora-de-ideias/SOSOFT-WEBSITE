import MissaoVisaoValores from "./Missao";
import SobreP from "./SobreP";
import Projectos from "./Projectos";
import ServicosESolucoes from "./ServiP";
import { Home, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Portifolio() {
  return (
    <main className="bg-white text-gray-800 pt-14 md:pt-20">
      {/* BARRA SUPERIOR - Breadcrumb */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-6 md:px-10 text-white">
        <h1 className="text-lg md:text-xl font-semibold tracking-wide">
          Portfólio
        </h1>

        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1 hover:underline">
            <Home size={16} />
            <span>Início</span>
          </Link>
          <MoveRight size={16} className="text-gray-300" />
          <span className="text-gray-200">Portfólio</span>
        </div>
      </section>

      {/* Seções do Portfólio */}
      <div className="space-y-16 md:space-y-20">
        <SobreP />
        <ServicosESolucoes />
        <Projectos />
        <MissaoVisaoValores />
      </div>
    </main>
  );
}
