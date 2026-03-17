import { Link, useLocation } from "react-router-dom";
import iconNav from "../assets/IconFooter.png";

const Logo = () => (
  <div className="flex items-center gap-3 text-xl font-semibold text-white cursor-pointer sm:text-3xl">
    <img src={iconNav} alt="SOSOFT Logo" className="object-contain h-8 sm:h-12" />
    <p className="font-grillages">SOSOFT</p>
  </div>
);

export default function RotaLogo() {
  const isHome = useLocation().pathname === "/";

  if (isHome) {
    return (
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Voltar ao topo"
        className="p-0 bg-transparent border-none"
      >
        <Logo />
      </button>
    );
  }

  return (
    <Link to="/" aria-label="Ir para o início">
      <Logo />
    </Link>
  );
}