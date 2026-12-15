import PaginaInicial from "../Pages/PaginaInicial/PaginaInicial";
import Sobre from "../Pages/Sobre/Sobre";
import Servicos from "../Pages/Servicos/Servicos";
import Portfolio from "../Pages/Portifolio/Portifolio";
import SolicitarServico from "../Pages/SolicitarServico/SolicitarServico"
import FaleConnosco from "../Pages/contacto/fale-conosco"
import { Routes, Route } from "react-router-dom";
import DefaultLayout from "../Templates/DefaultLayout";
import NotFound from "../Pages/NotFound/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Rota com Layout */}
      <Route path="/" element={<DefaultLayout />}>
        <Route index element={<PaginaInicial />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="servicos" element={<Servicos />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="contacto" element={<FaleConnosco/>}/>
        <Route path="solicitar-servico" element={<SolicitarServico />} />

        {/* Rota 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
