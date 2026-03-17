import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from "lucide-react";
import RotaLogo from "../../Hooks/RotaLogoFt";

const navigationLinks = [
  { name: "Início",     path: "/" },
  { name: "Serviços",   path: "/servicos" },
  { name: "Sobre Nós",  path: "/Sobre" },
  { name: "Portfólio",  path: "/Portfolio" },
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
  { icon: Facebook,  label: "Facebook",  url: "#" },
  { icon: Instagram, label: "Instagram", url: "#" },
  { icon: Linkedin,  label: "LinkedIn",  url: "#" },
];

const contactItems = [
  {
    icon: Phone,
    label: "Telefone",
    value: "+244 942 031 240",
    href: "tel:+244942031240",
  },
  {
    icon: Mail,
    label: "Email",
    value: "geral@sosoft.ao",
    href: "mailto:geral@sosoft.ao",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "R. Gregório José Mendes, Vila Alice — Luanda",
    href: null,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0d1f2d] text-white relative overflow-hidden">
      {/* Accent top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent" />

      {/* Blob decorativo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#2B8CAE]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative px-6 py-16 mx-auto max-w-7xl sm:px-8 lg:px-10 lg:py-20">

        {/* Grid principal — 12 colunas: 4 + 2gap + 2 + 3 + 3 */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-3">

          {/* Col 1 — Logo + Sobre + Redes */}
          <div className="lg:col-span-4">
            <RotaLogo />

            <p className="max-w-xs mt-5 text-sm leading-relaxed text-white/60">
              Empresa de tecnologia angolana especializada em soluções inovadoras
              que transformam desafios do dia a dia em oportunidades digitais para
              empresas e instituições.
            </p>

            {/* Redes sociais */}
            <div className="flex gap-3 mt-7">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group w-9 h-9 flex items-center justify-center rounded-xl bg-white/8 border border-white/10 hover:bg-[#2B8CAE] hover:border-[#2B8CAE] transition-all duration-300"
                  >
                    <Icon size={16} className="transition-colors duration-300 text-white/60 group-hover:text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2 — Navegação */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-5 text-xs font-semibold tracking-widest uppercase text-white/40">
              Navegação
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 text-[#2B8CAE]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Serviços */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-semibold tracking-widest uppercase text-white/40">
              Serviços
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/servicos"
                    className="group flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 text-[#2B8CAE] flex-shrink-0" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contacto */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 text-xs font-semibold tracking-widest uppercase text-white/40">
              Contacto
            </h3>
            <div className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex items-start gap-3 group">
                    <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/8 border border-white/10 group-hover:bg-[#2B8CAE] group-hover:border-[#2B8CAE] transition-all duration-300 flex-shrink-0">
                      <Icon size={15} className="transition-colors duration-300 text-white/60 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 font-medium mb-0.5">{item.label}</p>
                      <p className="text-sm leading-snug transition-colors duration-200 text-white/70 group-hover:text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href}>
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divisória + Copyright */}
        <div className="border-t mt-14 pt-7 border-white/10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} SOSOFT. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <Link
                to="/politica-privacidade"
                className="text-xs transition-colors duration-200 text-white/40 hover:text-white/70"
              >
                Política de Privacidade
              </Link>
              <Link
                to="/termos-uso"
                className="text-xs transition-colors duration-200 text-white/40 hover:text-white/70"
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