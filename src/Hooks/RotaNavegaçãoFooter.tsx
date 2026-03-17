import { Link, useLocation } from "react-router-dom";

export default function RotaNavegacaoFooter() {
  const isHome = useLocation().pathname === "/";

  const linkClass = "hover:text-[#F19209] text-xs sm:text-base transition-colors duration-700 cursor-pointer";

  if (isHome) {
    return (
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={linkClass + " bg-transparent border-none p-0"}
      >
        Início
      </button>
    );
  }

  return (
    <Link to="/" className={linkClass}>
      Início
    </Link>
  );
}