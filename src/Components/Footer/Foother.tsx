import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import RotaLogo from "../../Hooks/RotaLogoFt";


export default function Footer() {
  const navigationLinks = [
    { name: "Início", path: "/" },
    { name: "Serviços", path: "#servicos" },
    { name: "Sobre Nós", path: "/Sobre" },
    { name: "Portfólio", path: "/Portfolio" },
  ];

  const services = [
    "Desenvolvimento Web e Mobile",
    "Criação de Cartões de Identificação",
    "Infraestrutura e Redes",
    "Serviços em Nuvem",
    "Consultoria e Suporte Técnico",
    "Design e Identidade Visual",
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook", url: "#" },
    { icon: Instagram, label: "Instagram", url: "#" },
    { icon: Linkedin, label: "LinkedIn", url: "#" },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#0f172a] to-[#237093] text-white bg-[#0f172a]">
      <div className="px-6 py-16 mx-auto max-w-7xl">
        {/* Grid Principal */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Coluna 1 - Logo e Sobre */}
          <div className="lg:col-span-4">
            <RotaLogo />
            <p className="mt-6 text-sm leading-relaxed text-white/90 md:text-base">
              Somos uma empresa de tecnologia angolana, especializada em
              desenvolver soluções inovadoras que transformam desafios do dia a
              dia em oportunidades digitais para empresas e instituições.
            </p>

            {/* Redes Sociais */}
            <div className="flex gap-4 mt-8">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 transition-colors duration-300 rounded-lg bg-white/10 hover:bg-white/20 group"
                  aria-label={social.label}
                >
                  <social.icon
                    size={20}
                    className="transition-transform group-hover:scale-110"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Coluna 2 - Navegação */}
          <div className="lg:col-span-3 lg:col-start-6">
            <h3 className="pb-2 mb-6 text-lg font-bold border-b border-white/20">
              Navegação
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-white/80 hover:text-[var(--primary)] transition-colors duration-300 group"
                  >
                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3 - Serviços */}
          <div className="lg:col-span-3">
            <h3 className="pb-2 mb-6 text-lg font-bold border-b border-white/20">
              Serviços
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#servicos"
                    className="flex items-center gap-2 text-white/80 hover:text-[var(--primary)] transition-colors duration-300 group"
                  >
                    <ArrowUpRight
                      size={16}
                      className="transition-opacity opacity-0 group-hover:opacity-100"
                    />
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4 - Contacto */}
          <div className="lg:col-span-3">
            <h3 className="pb-2 mb-6 text-lg font-bold border-b border-white/20">
              Contacto
            </h3>
            <div className="space-y-4">
              <a
                href="tel:+244942031240"
                className="flex items-center gap-3 transition-colors duration-300 text-white/80 group"
              >
                <div className="flex items-center justify-center w-10 h-10 transition-colors duration-300 rounded-lg bg-white/10 hover:bg-white/20">
                  <Phone
                    size={18}
                    className="transition-transform group-hover:scale-110"
                  />
                </div>
                <div className="hover:text-[var(--primary)]">
                  <p className="text-sm font-medium">Telefone</p>
                  <p className="text-sm">+244 942 031 240</p>
                </div>
              </a>

              <a
                href="mailto:geral@sosoft.ao"
                className="flex items-center gap-3 transition-colors duration-300 text-white/80 group"
              >
                <div className="flex items-center justify-center w-10 h-10 transition-colors duration-300 rounded-lg bg-white/10 hover:bg-white/20">
                  <Mail
                    size={18}
                    className="transition-transform group-hover:scale-110"
                  />
                </div>
                <div className="hover:text-[var(--primary)]">
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm">geral@sosoft.ao</p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-white/80">
                <div className="flex items-center justify-center w-10 h-10 transition-colors duration-300 rounded-lg bg-white/10 hover:bg-white/20">
                  <MapPin
                    size={18}
                    className="transition-transform group-hover:scale-110"
                  />
                </div>
                <div className="hover:text-[var(--primary)]">
                  <p className="text-sm font-medium">Localização</p>
                  <p className="text-sm">
                    R. Gregorio Jose Mendes Vila Alice -
                    Luanda
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 mt-12 text-center border-t border-white/20">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-white/70">
              © {new Date().getFullYear()} Sosoft. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                to="/politica-privacidade"
                className="transition-colors text-white/70 hover:text-white"
              >
                Política de Privacidade
              </Link>
              <Link
                to="/termos-uso"
                className="transition-colors text-white/70 hover:text-white"
              >
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
