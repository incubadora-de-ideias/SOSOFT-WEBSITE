import { motion } from "framer-motion";
import { Home, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import MissaoVisaoValores from "./Missao";
import SobreP from "./SobreP";
import Projectos from "./Projectos";
import ServicosESolucoes from "./ServiP";

export default function Portifolio() {
  return (
    <main className="text-gray-800 bg-white pt-14 md:pt-14">

      {/* ── Barra superior — Breadcrumb ───────────────────────────────────── */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-6 md:px-10 text-white">
        <motion.h1
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-base font-semibold tracking-wide md:text-lg"
        >
          Portfólio
        </motion.h1>

        <motion.nav
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-sm"
        >
          <Link
            to="/"
            className="flex items-center gap-1.5 hover:text-white/80 transition-colors duration-200"
          >
            <Home size={14} />
            <span>Início</span>
          </Link>
          <ChevronRight size={14} className="text-white/50" />
          <span className="text-white/70">Portfólio</span>
        </motion.nav>
      </section>

      {/* ── Secções ───────────────────────────────────────────────────────── */}
      <div>
        <SobreP />
        <ServicosESolucoes />
        <Projectos />
        <MissaoVisaoValores />
      </div>
    </main>
  );
}