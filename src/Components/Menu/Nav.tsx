import { ChevronDown, Menu, X, PanelRight, ArrowRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import BotaoMenu from "../../Hooks/Menu";
import iconNav from "../../assets/IconNav.png";
import ImageProtetor from "../ImageProtetor/ImageProtector";
import ThemeToggle from "../theme/themeToggle";
import LanguageToggle from "../lang/languageToggle";
import { useTranslation } from "../../i18n/useTranslations";


// ─── Dados de navegação ───────────────────────────────────────────────────────
interface NavItem {
  label: string;
  to: string;
}

// ─── NavLink com underline animado ────────────────────────────────────────────
const NavLinkStyled = ({ to, label }: NavItem) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative text-sm font-medium transition-colors duration-300
       after:content-[''] after:absolute after:left-0 after:-bottom-1.5
       after:h-0.5 after:rounded-full after:bg-primary after:transition-all after:duration-300 ${
         isActive
           ? "text-primary after:w-full"
           : "text-muted-foreground hover:text-primary hover:after:w-full after:w-0"
       }`
    }
  >
    {label}
  </NavLink>
);

// ─── Logo ─────────────────────────────────────────────────────────────────────
const Logo = () => (
  <Link to="/" className="flex items-center shrink-0 gap-2.5">
    <ImageProtetor
      src={iconNav}
      alt="SOSOFT Logo"
      className="object-contain h-7 sm:h-9"
    />
    <p className="text-lg font-gotham sm:text-xl font-semibold">
      <span className="text-primary">SOS</span>
      <span className="text-foreground">OFT</span>
    </p>
  </Link>
);

// ─── Componente principal ─────────────────────────────────────────────────────
export default function Nav() {
  const { t } = useTranslation();

  // ✅ agora dentro do componente, porque dependem de `t`
  const navLinks: NavItem[] = [
    { label: t.nav.about, to: "/Sobre" },
    { label: t.nav.services, to: "/servicos" },
    { label: t.nav.portfolio, to: "/portfolio" },
  ];

  const paginasLinks: NavItem[] = [
    { label: t.nav.requestService, to: "/solicitar-servico" },
  ];

  const { menuOpen, CloseMenu, OpenMenu } = BotaoMenu();
  const { sideBar, CloseSideBar, OpenSideBar } = BotaoMenu();

  const [isPagesOpen, setIsPagesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    CloseMenu();
    CloseSideBar();
    setIsPagesOpen(false);
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsPagesOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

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
    <header className="fixed top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      {/* ── Navbar flutuante ───────────────────────────────────────────── */}
      <nav
        className={`mx-auto max-w-7xl flex items-center justify-between px-5 sm:px-7 h-14 sm:h-16 rounded-2xl bg-background/80 backdrop-blur-xl border border-border transition-shadow duration-300 ${
          scrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        <Logo />

        <div className="items-center hidden gap-7 lg:flex">
          {navLinks.map(l => (
            <NavLinkStyled key={l.to} {...l} />
          ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setIsPagesOpen(true)}
            onMouseLeave={() => setIsPagesOpen(false)}
          >
            <button
              onClick={() => setIsPagesOpen(v => !v)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 relative group ${
                isPagesOpen ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              {t.nav.pages}
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${isPagesOpen ? "rotate-180" : ""}`}
              />
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
            </button>

            <AnimatePresence>
              {isPagesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full mt-3 w-56 bg-popover border border-border rounded-2xl shadow-xl overflow-hidden z-50"
                >
                  <div className="p-1.5">
                    {paginasLinks.map(item => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setIsPagesOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
                      >
                        {item.label}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="items-center hidden gap-2.5 lg:flex">
          <LanguageToggle />
          <ThemeToggle />

          <Link to="/contacto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2 ml-1 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-sm hover:opacity-90 transition-all duration-300"
            >
              {t.nav.contactUs}
            </motion.button>
          </Link>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={OpenSideBar}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
            aria-label={t.nav.openPanel}
          >
            <PanelRight size={17} strokeWidth={2} />
          </motion.button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
            onClick={OpenMenu}
            aria-label={"openMenu" in t.nav ? t.nav.openMenu : "Open menu"}
          >
            <Menu size={20} strokeWidth={2} />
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
              onClick={CloseSideBar}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 flex flex-col h-screen bg-card shadow-2xl w-80 rounded-l-3xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <Logo />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={CloseSideBar}
                  className="flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-200"
                  aria-label={t.nav.closePanel}
                >
                  <X size={17} />
                </motion.button>
              </div>

              <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                <div>
                  <p className="mb-3 text-xs font-medium text-muted-foreground">
                    {t.nav.preferences}
                  </p>
                  <div className="flex items-center gap-3">
                    <LanguageToggle />
                    <ThemeToggle />
                  </div>
                </div>

                <div className="bg-accent rounded-2xl p-4">
                  <p className="text-sm leading-relaxed text-accent-foreground">
                    {t.nav.companyBlurb}
                  </p>
                </div>

                <div>
                  <p className="mb-3 text-xs font-medium text-muted-foreground">
                    {t.nav.quickNav}
                  </p>
                  <div className="space-y-0.5">
                    {[...navLinks, ...paginasLinks].map(item => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={CloseSideBar}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
                      >
                        {item.label}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-medium text-muted-foreground">
                    {t.nav.contact}
                  </p>

                  <a
                    href="mailto:geral@sosoft.ao"
                    className="text-sm text-primary hover:underline block"
                  >
                    geral@sosoft.ao
                  </a>
                </div>
              </div>

              <div className="p-6 border-t border-border">
                <Link to="/contacto" onClick={CloseSideBar}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-sm hover:opacity-90 transition-all duration-300"
                  >
                    {t.nav.contactUs}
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
              onClick={CloseMenu}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 flex flex-col h-screen bg-card shadow-2xl w-80 rounded-l-3xl"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <Logo />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={CloseMenu}
                  className="flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-200"
                  aria-label={t.nav.closeMenu}
                >
                  <X size={17} />
                </motion.button>
              </div>

              <div className="flex items-center gap-3 px-6 pt-5">
                <LanguageToggle />
              </div>

              <div className="flex-1 p-6 overflow-y-auto">
                <nav className="space-y-0.5">
                  {[{ label: t.nav.home, to: "/" }, ...navLinks].map((item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <Link
                        to={item.to}
                        onClick={CloseMenu}
                        className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
                      >
                        {item.label}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" />
                      </Link>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.06 }}
                  >
                    <details className="group">
                      <summary className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 cursor-pointer list-none">
                        {t.nav.pages}
                        <ChevronDown size={14} className="transition-transform duration-300 group-open:rotate-180" />
                      </summary>
                      <div className="mt-1 ml-3 space-y-0.5 border-l-2 border-primary/20 pl-3">
                        {paginasLinks.map(item => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={CloseMenu}
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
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

              <div className="p-6 border-t border-border">
                <Link to="/contacto" onClick={CloseMenu}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-sm hover:opacity-90 transition-all duration-300"
                  >
                    {t.nav.contactUs}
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
