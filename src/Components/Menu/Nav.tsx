import { ChevronDown, Menu, X, PanelRight, ArrowRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import BotaoMenu from "../../Hooks/Menu";
import iconNav from "../../assets/IconNav.png";
import ImageProtetor from "../ImageProtetor/ImageProtector";
import ThemeToggle from "../theme/themeToggle";
import LanguageToggle from "../lang/languageToggle";

// ─── Dados de navegação ───────────────────────────────────────────────────────
interface NavItem {
  label: string;
  to: string;
}

const navLinks: NavItem[] = [
  { label: "Sobre Nós", to: "/Sobre" },
  { label: "Serviços", to: "/servicos" },
  { label: "Portfólio", to: "/portfolio" },
];

const paginasLinks: NavItem[] = [
  { label: "Solicitar Serviço", to: "/solicitar-servico" },
];

// ─── NavLink com underline animado ────────────────────────────────────────────
const NavLinkStyled = ({ to, label }: NavItem) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative text-sm font-medium transition-colors duration-300
       after:content-[''] after:absolute after:left-0 after:-bottom-1
       after:h-0.5 after:bg-[#2B8CAE] dark:after:bg-[#4FB0D6] after:transition-all after:duration-400 ${
         isActive
           ? "text-[#2B8CAE] dark:text-[#4FB0D6] after:w-full"
           : "text-gray-700 dark:text-neutral-300 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6] hover:after:w-full after:w-0"
       }`
    }
  >
    {label}
  </NavLink>
);

// ─── Logo ─────────────────────────────────────────────────────────────────────
const Logo = () => (
  <Link to="/" className="flex items-center flex-shrink-0 gap-3">
    <ImageProtetor
      src={iconNav}
      alt="SOSOFT Logo"
      className="object-contain h-8 sm:h-10"
    />
    <p className="text-xl font-gotham sm:text-2xl font-semibold">
      <span className="text-[#2B8CAE] dark:text-[#4FB0D6]">SOS</span>
      <span className="text-gray-900 dark:text-white">OFT</span>
    </p>
  </Link>
);

// ─── Componente principal ─────────────────────────────────────────────────────
export default function Nav() {
  const { menuOpen, CloseMenu, OpenMenu } = BotaoMenu();
  const { sideBar, CloseSideBar, OpenSideBar } = BotaoMenu();

  const [isPagesOpen, setIsPagesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Fechar menus ao mudar de rota
  useEffect(() => {
    CloseMenu();
    CloseSideBar();
    setIsPagesOpen(false);
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  // Detectar scroll para shadow na navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsPagesOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Bloquear scroll quando menu ou sidebar estiver aberto
  useEffect(() => {
    if (menuOpen || sideBar) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [menuOpen, sideBar]);

  return (
    <header className="fixed top-0 z-50 w-full">
      {/* ── Navbar ─────────────────────────────────────────────────────── */}
      <nav
        className={`flex items-center justify-between px-6 sm:px-10 h-16 sm:h-20 bg-white/95 dark:bg-neutral-950/90 backdrop-blur-md border-b border-gray-100 dark:border-neutral-800 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-gray-200/60 dark:shadow-black/40" : "shadow-none"
        }`}
      >
        <Logo />

        {/* Desktop links */}
        <div className="items-center hidden gap-8 lg:flex">
          {navLinks.map(l => (
            <NavLinkStyled key={l.to} {...l} />
          ))}

          {/* Dropdown Páginas */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setIsPagesOpen(true)}
            onMouseLeave={() => setIsPagesOpen(false)}
          >
            <button
              onClick={() => setIsPagesOpen(v => !v)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 relative group ${
                isPagesOpen
                  ? "text-[#2B8CAE] dark:text-[#4FB0D6]"
                  : "text-gray-700 dark:text-neutral-300 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6]"
              }`}
            >
              Páginas
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${isPagesOpen ? "rotate-180" : ""}`}
              />
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2B8CAE] dark:bg-[#4FB0D6] transition-all duration-400 group-hover:w-full" />
            </button>

            <AnimatePresence>
              {isPagesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full mt-2.5 w-52 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl shadow-xl overflow-hidden z-50"
                >
                  {paginasLinks.map((item, i) => (
                    <div key={item.to}>
                      {i > 0 && <div className="h-px mx-3 bg-gray-50 dark:bg-neutral-800" />}
                      <Link
                        to={item.to}
                        onClick={() => setIsPagesOpen(false)}
                        className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 dark:text-neutral-300 hover:bg-[#2B8CAE]/5 dark:hover:bg-[#4FB0D6]/10 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6] transition-colors duration-200 group"
                      >
                        {item.label}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                      </Link>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop right actions */}
        <div className="items-center hidden gap-3 lg:flex">
          <LanguageToggle />
          <ThemeToggle />

          <Link to="/contacto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2 rounded-xl border border-[#2B8CAE] dark:border-[#4FB0D6] text-[#2B8CAE] dark:text-[#4FB0D6] text-sm font-semibold hover:bg-[#2B8CAE] dark:hover:bg-[#4FB0D6] hover:text-white dark:hover:text-neutral-950 transition-all duration-300"
            >
              Fale connosco
            </motion.button>
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={OpenSideBar}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 dark:border-neutral-700 text-gray-600 dark:text-neutral-300 hover:border-[#2B8CAE]/40 dark:hover:border-[#4FB0D6]/40 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6] transition-all duration-200"
            aria-label="Abrir painel lateral"
          >
            <PanelRight size={18} />
          </motion.button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-9 h-9 text-gray-700 transition-colors rounded-lg dark:text-neutral-300 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6]"
            onClick={OpenMenu}
            aria-label="Abrir menu"
          >
            <Menu size={24} />
          </motion.button>
        </div>
      </nav>

      {/* ── Sidebar (desktop) ──────────────────────────────────────────── */}
      <AnimatePresence>
        {sideBar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={CloseSideBar}
            />

            {/* Painel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 flex flex-col h-screen bg-white dark:bg-neutral-950 shadow-2xl w-80"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-neutral-800">
                <Logo />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={CloseSideBar}
                  className="flex items-center justify-center w-8 h-8 text-gray-500 transition-all rounded-lg dark:text-neutral-400 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800"
                  aria-label="Fechar painel"
                >
                  <X size={18} />
                </motion.button>
              </div>

              {/* Corpo */}
              <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                {/* Preferências */}
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-widest text-gray-400 uppercase dark:text-neutral-500">
                    Preferências
                  </p>
                  <div className="flex items-center gap-3">
                    <LanguageToggle />
                    <ThemeToggle />
                  </div>
                </div>

                {/* Descrição */}
                <div className="bg-[#2B8CAE]/5 dark:bg-[#4FB0D6]/10 border border-[#2B8CAE]/10 dark:border-[#4FB0D6]/20 rounded-xl p-4">
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
                    Somos uma empresa de tecnologia especializada no desenvolvimento
                    de software e sistemas inovadores. Transformamos desafios do
                    dia-a-dia em soluções inteligentes.
                  </p>
                </div>

                {/* Links rápidos */}
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-widest text-gray-400 uppercase dark:text-neutral-500">
                    Navegação rápida
                  </p>
                  <div className="space-y-1">
                    {[...navLinks, ...paginasLinks].map(item => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={CloseSideBar}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-gray-700 dark:text-neutral-300 hover:bg-[#2B8CAE]/5 dark:hover:bg-[#4FB0D6]/10 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6] transition-all duration-200 group"
                      >
                        {item.label}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Contacto rápido */}
                <div>
                  <p className="mb-3 text-xs font-semibold tracking-widest text-gray-400 uppercase dark:text-neutral-500">
                    Contacto
                  </p>
                  <a
                    href="mailto:geral@sosoft.ao"
                    className="text-sm text-[#2B8CAE] dark:text-[#4FB0D6] hover:underline block"
                  >
                    geral@sosoft.ao
                  </a>
                </div>
              </div>

              {/* Rodapé */}
              <div className="p-6 border-t border-gray-100 dark:border-neutral-800">
                <Link to="/contacto" onClick={CloseSideBar}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2B8CAE] to-[#237093] dark:from-[#4FB0D6] dark:to-[#2B8CAE] text-white dark:text-neutral-950 text-sm font-semibold shadow-md shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/40 transition-all duration-300"
                  >
                    Fale connosco
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Menu mobile ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={CloseMenu}
            />

            {/* Painel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 flex flex-col h-screen bg-white dark:bg-neutral-950 shadow-2xl w-80"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-neutral-800">
                <Logo />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={CloseMenu}
                  className="flex items-center justify-center w-8 h-8 text-gray-500 transition-all rounded-lg dark:text-neutral-400 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-neutral-800"
                  aria-label="Fechar menu"
                >
                  <X size={18} />
                </motion.button>
              </div>

              {/* Preferências */}
              <div className="flex items-center gap-3 px-6 pt-5">
                <LanguageToggle />
              </div>

              {/* Links */}
              <div className="flex-1 p-6 overflow-y-auto">
                <nav className="space-y-1">
                  {[{ label: "Início", to: "/" }, ...navLinks].map((item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <Link
                        to={item.to}
                        onClick={CloseMenu}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-gray-800 dark:text-neutral-200 hover:bg-[#2B8CAE]/5 dark:hover:bg-[#4FB0D6]/10 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6] transition-all duration-200 group"
                      >
                        {item.label}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                      </Link>
                    </motion.div>
                  ))}

                  {/* Páginas com accordion */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.06 }}
                  >
                    <details className="group">
                      <summary className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-gray-800 dark:text-neutral-200 hover:bg-[#2B8CAE]/5 dark:hover:bg-[#4FB0D6]/10 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6] transition-all duration-200 cursor-pointer list-none">
                        Páginas
                        <ChevronDown size={14} className="transition-transform duration-300 group-open:rotate-180" />
                      </summary>
                      <div className="mt-1 ml-3 space-y-0.5 border-l-2 border-[#2B8CAE]/20 dark:border-[#4FB0D6]/20 pl-3">
                        {paginasLinks.map(item => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={CloseMenu}
                            className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-gray-700 dark:text-neutral-300 hover:bg-[#2B8CAE]/5 dark:hover:bg-[#4FB0D6]/10 hover:text-[#2B8CAE] dark:hover:text-[#4FB0D6] transition-all duration-200 group"
                          >
                            {item.label}
                            <ArrowRight className="w-3 h-3 transition-opacity opacity-0 group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </details>
                  </motion.div>
                </nav>
              </div>

              {/* Rodapé */}
              <div className="p-6 border-t border-gray-100 dark:border-neutral-800">
                <Link to="/contacto" onClick={CloseMenu}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2B8CAE] to-[#237093] dark:from-[#4FB0D6] dark:to-[#2B8CAE] text-white dark:text-neutral-950 text-sm font-semibold shadow-md shadow-[#2B8CAE]/25 transition-all duration-300"
                  >
                    Fale connosco
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
