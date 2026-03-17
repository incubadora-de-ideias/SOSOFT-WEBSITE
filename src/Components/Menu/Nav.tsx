import { ChevronDown, Menu, TextAlignEnd, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import BotaoMenu from "../../Hooks/Menu";
import iconNav from "../../assets/IconNav.png";
import ImageProtetor from "../ImageProtetor/ImageProtector";

export default function Nav() {
  const { menuOpen, CloseMenu, OpenMenu } = BotaoMenu();
  const { sideBar, CloseSideBar, OpenSideBar } = BotaoMenu();

  // Estado para controlar a visibilidade do submenu
  const [isPagesOpen, setIsPagesOpen] = useState(false);

  //Evitar o scrollY
  useEffect(() => {
    if (menuOpen || sideBar) {
      // Salvar a posição atual do scroll
      const scrollY = window.scrollY;

      // Adicionar classe ao body para impedir scroll
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";

      return () => {
        // Restaurar scroll quando componente desmontar
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [menuOpen, sideBar]);

  return (
    <header className="fixed top-0 z-50 w-full scroll-smooth">
      {/* Navbar com design limpo e moderno */}
      <nav className="flex items-center justify-between px-6 border-b h-14 sm:h-20 bg-white/95 backdrop-blur-sm">
        {/* Logo */}
        <Link to="/">
          <div className="flex items-center gap-3">
            <ImageProtetor
              src={iconNav}
              alt="Sosoft Logo"
              className="object-contain h-8 sm:h-12"
            />
            <p className="text-xl sm:text-3xl text-[#2B8CAE] font-grillages">
              <span>SOS</span>
              <span className="text-black ">OFT</span>
            </p>
          </div>
        </Link>

        {/* Menu desktop */}
        <div className="items-center hidden gap-8 lg:flex">
          <NavLink
            to="/Sobre"
            className={({ isActive }) =>
              `relative transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#2B8CAE] after:transition-all after:duration-500 ${
                isActive
                  ? "text-[#2B8CAE] after:w-full"
                  : "hover:text-[#2B8CAE] hover:after:w-full after:w-0"
              }`
            }
          >
            Sobre Nós
          </NavLink>

          <NavLink
            to="/servicos"
            className={({ isActive }) =>
              `relative transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#2B8CAE] after:transition-all after:duration-500 ${
                isActive
                  ? "text-[#2B8CAE] after:w-full"
                  : "hover:text-[#2B8CAE] hover:after:w-full after:w-0"
              }`
            }
          >
            Serviços
          </NavLink>

          <NavLink
            to="/portfolio"
            className={({ isActive }) =>
              `relative transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-[#2B8CAE] after:transition-all after:duration-500 ${
                isActive
                  ? "text-[#2B8CAE] after:w-full"
                  : "hover:text-[#2B8CAE] hover:after:w-full after:w-0"
              }`
            }
          >
            Portfólio
          </NavLink>

          {/* Submenu de Paginas */}
          <div
            className="relative"
            onMouseEnter={() => setIsPagesOpen(true)}
            onMouseLeave={() => setIsPagesOpen(false)}
          >
            <button className="flex items-center gap-1 text-gray-800 text-base font-medium hover:text-[#2B8CAE] transition-colors relative group">
              Paginas
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  isPagesOpen ? "rotate-180" : ""
                }`}
              />
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2B8CAE] transition-all duration-300 group-hover:w-full"></span>
            </button>

            {/* Dropdown Menu */}
            {isPagesOpen && (
              <div className="absolute left-0 z-50 w-48 py-2 mt-2 bg-white border border-gray-100 rounded-lg shadow-xl top-full animate-fadeIn">
                <Link
                  to="/solicitar-servico"
                  className="block px-4 py-3 text-gray-700 hover:bg-[#2B8CAE]/5 hover:text-[#2B8CAE] transition-colors"
                  onClick={() => setIsPagesOpen(false)}
                >
                  Solicitar Serviço
                </Link>
                <div className="my-1 border-t border-gray-100"></div>
                <Link
                  to="/equipa"
                  className="block px-4 py-3 text-gray-700 hover:bg-[#2B8CAE]/5 hover:text-[#2B8CAE] transition-colors"
                  onClick={() => setIsPagesOpen(false)}
                >
                  Nossa Equipa
                </Link>
              </div>
            )}
          </div>

          {/* Botão de sidebar  */}
          <div className="flex items-center">
            <Link to="/contacto">
              <button className="px-6 py-2.5 rounded-lg border border-[#2B8CAE] font-medium hover:bg-[#2B8CAE] hover:text-white transition-colors shadow-sm hover:shadow-md">
                Fale connosco
              </button>
            </Link>
          </div>

          <button className=" lg:m-6" onClick={OpenSideBar}>
            <TextAlignEnd size={20} />
          </button>
        </div>

        {/* Botão de menu mobile */}
        <button className="lg:hidden" onClick={OpenMenu}>
          <Menu size={28} className="text-gray-800" />
        </button>
      </nav>

      {/* SideBar */}
      {sideBar && (
        <div className="fixed inset-0 z-50 ">
          {/* Overlay */}
          <div
            className="absolute inset-0 h-screen bg-black/70 backdrop-blur-sm"
            onClick={CloseSideBar}
          />

          {/* Menu panel */}
          <div className="absolute top-0 right-0 flex flex-col h-screen bg-white shadow-xl w-80">
            <div className="flex-1 p-6">
              {/* Cabeçalho do menu SideBar */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <ImageProtetor
                    src={iconNav}
                    alt="Sosoft Logo"
                    className="object-contain h-8 sm:h-12"
                  />
                  <p className="text-xl sm:text-3xl text-[#2B8CAE] font-grillages">
                    <span>SOS</span>
                    <span className="text-black ">OFT</span>
                  </p>
                </div>
                <button onClick={CloseSideBar}>
                  <X size={24} className="text-gray-700" />
                </button>
              </div>

              {/* Links do menu sidebar */}
              <div className="space-y-6">
                <p className="leading-relaxed">
                  Somos uma empresa de tecnologia, especializada no
                  desenvolvimento de software e sistemas inovadores. Nosso foco
                  e transformar desafios do dia a dia em soluções inteligentes
                </p>
              </div>
            </div>

            {/* Botão no fundo */}
            <div className="p-6 border-t border-gray-100">
              <Link to="/contacto">
                <button className="w-full px-6 py-3 rounded-lg bg-[#2B8CAE] text-white font-medium hover:bg-[#2B8CAE]/90 transition-colors shadow-sm">
                  Fale connosco
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Menu mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 ">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm "
            onClick={CloseMenu}
          />

          {/* Menu panel */}
          <div className="absolute top-0 right-0 flex flex-col h-screen bg-white shadow-xl w-80">
            <div className="flex-1 p-6">
              {/* Cabeçalho do menu mobile */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <ImageProtetor
                    src={iconNav}
                    alt="Sosoft Logo"
                    className="object-contain h-8 sm:h-12"
                  />
                  <p className="text-xl sm:text-3xl text-[#2B8CAE] font-grillages">
                    <span>SOS</span>
                    <span className="text-black ">OFT</span>
                  </p>
                </div>
                <button onClick={CloseMenu}>
                  <X size={24} className="text-gray-700" />
                </button>
              </div>

              {/* Links do menu mobile */}
              <div className="space-y-4">
                <Link
                  to="/PaginaInicial"
                  onClick={CloseMenu}
                  className="block text-gray-800 text-lg font-medium hover:text-[#2B8CAE] transition-colors py-2"
                >
                  Início
                </Link>

                <Link
                  to="/servicos"
                  className="block text-gray-800 text-lg font-medium hover:text-[#2B8CAE] transition-colors py-2"
                >
                  Serviços
                </Link>

                <Link
                  to="/Sobre"
                  onClick={CloseMenu}
                  className="block text-gray-800 text-lg font-medium hover:text-[#2B8CAE] transition-colors py-2"
                >
                  Sobre Nós
                </Link>

                <Link
                  to="/portfolio"
                  onClick={CloseMenu}
                  className="block text-gray-800 text-lg font-medium hover:text-[#2B8CAE] transition-colors py-2"
                >
                  Portfólio
                </Link>

                {/* Submenu mobile para Paginas */}
                <details className="group">
                  <summary className="flex items-center justify-between text-gray-800 text-lg font-medium hover:text-[#2B8CAE] transition-colors py-2 cursor-pointer list-none">
                    Paginas
                    <ChevronDown
                      size={16}
                      className="transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="mt-2 ml-4 space-y-3">
                    <Link
                      to="/solicitar-servico"
                      className="block px-4 py-3 text-gray-700 hover:bg-[#2B8CAE]/5 hover:text-[#2B8CAE] transition-colors"
                      onClick={() => setIsPagesOpen(false)}
                    >
                      Solicitar Serviço
                    </Link>
                    <div className="my-1 border-t border-gray-100"></div>
                    <Link
                      to="/equipa"
                      className="block px-4 py-3 text-gray-700 hover:bg-[#2B8CAE]/5 hover:text-[#2B8CAE] transition-colors"
                      onClick={() => setIsPagesOpen(false)}
                    >
                      Nossa Equipa
                    </Link>
                  </div>
                </details>

                <a
                  href="#Contacto"
                  onClick={CloseMenu}
                  className="block text-gray-800 text-lg font-medium hover:text-[#2B8CAE] transition-colors py-2"
                >
                  Contacto
                </a>

                <div className="p-6 border-t border-gray-100">
                  <button className="w-full px-6 py-3 rounded-lg bg-[#2B8CAE] text-white font-medium hover:bg-[#2B8CAE]/90 transition-colors shadow-sm">
                    Fale connosco
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
