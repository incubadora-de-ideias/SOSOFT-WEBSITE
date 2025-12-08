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
    { name: "Contacto", path: "#contacto" },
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
      <div className="max-w-7xl mx-auto py-16 px-6">
        {/* Grid Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Coluna 1 - Logo e Sobre */}
          <div className="lg:col-span-4">
            <RotaLogo />
            <p className="text-white/90 mt-6 leading-relaxed text-sm md:text-base">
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
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon
                    size={20}
                    className="group-hover:scale-110 transition-transform"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Coluna 2 - Navegação */}
          <div className="lg:col-span-3 lg:col-start-6">
            <h3 className="text-lg font-bold mb-6 pb-2 border-b border-white/20">
              Navegação
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-white/80 hover:text-[var(--primary)] transition-colors duration-300 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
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
            <h3 className="text-lg font-bold mb-6 pb-2 border-b border-white/20">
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
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4 - Contacto */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-bold mb-6 pb-2 border-b border-white/20">
              Contacto
            </h3>
            <div className="space-y-4">
              <a
                href="tel:+244942031240"
                className="flex items-center gap-3 text-white/80 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                  <Phone
                    size={18}
                    className="group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="hover:text-[var(--primary)]">
                  <p className="text-sm font-medium">Telefone</p>
                  <p className="text-sm">+244 942 031 240</p>
                </div>
              </a>

              <a
                href="mailto:geral@sosoft.ao"
                className="flex items-center gap-3 text-white/80 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                  <Mail
                    size={18}
                    className="group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="hover:text-[var(--primary)]">
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm">geral@sosoft.ao</p>
                </div>
              </a>

              <div className="flex items-center gap-3 text-white/80">
                <div className="w-10 h-10 bg-white/10 rounded-lg  flex items-center justify-center hover:bg-white/20 transition-colors duration-300">
                  <MapPin
                    size={18}
                    className="group-hover:scale-110 transition-transform"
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

        {/* Newsletter */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <div className="max-w-xl mx-auto text-center">
            <h4 className="text-lg font-bold mb-4">Mantenha-se atualizado</h4>
            <p className="text-white/80 mb-6">
              Subscreva nossa newsletter para receber novidades e dicas sobre
              tecnologia.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#0ccbec] focus:ring-1 focus:ring-[#0ccbec]"
              />
              <button
                type="submit"
                className="px-6 py-3 back-primary text-white font-medium rounded-lg hover:bg-[#0ba7c2] transition-colors duration-300 whitespace-nowrap"
              >
                Subscrever
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/20 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © {new Date().getFullYear()} Sosoft. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                to="/politica-privacidade"
                className="text-white/70 hover:text-white transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                to="/termos-uso"
                className="text-white/70 hover:text-white transition-colors"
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
