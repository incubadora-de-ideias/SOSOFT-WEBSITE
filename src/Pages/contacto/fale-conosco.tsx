import { motion, type Transition } from "framer-motion";
import { Home, ChevronRight, Phone, Mail, MapPin, Clock, Instagram, Linkedin, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" } as Transition,
});

const contactos = [
  {
    icon: Phone,
    label: "Telefone / WhatsApp",
    valor: "+244 942 031 240",
    href: "tel:+244923456789",
  },
  {
    icon: Mail,
    label: "Email",
    valor: "geral@sosoft.ao",
    href: "mailto:geral@sosoft.ao",
  },
  {
    icon: MapPin,
    label: "Endereço",
    valor: "Rua Gregorio Jose Mendes, Vila Alice-Luanda",
    href: "https://www.google.com/maps/place/R.+Greg%C3%B3rio+Jos%C3%A9+Mendes,+Luanda/data=!4m2!3m1!1s0x1a51f3c965265e8b:0x21f4f4d352e24af1?sa=X&ved=1t:242&ictx=111",
  },
  {
    icon: Clock,
    label: "Horário",
    valor: "Seg – Sex",
    href: null,
  },
];

const redes = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Linkedin,  label: "LinkedIn",  href: "https://linkedin.com" },
  { icon: Facebook,  label: "Facebook",  href: "https://facebook.com" },
];

export default function FaleConnosco() {
  return (
    <main className="text-gray-800 bg-gray-50 mt-14 md:mt-14">

      {/* Barra superior */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-6 md:px-10 text-white">
        <h1 className="text-base font-semibold tracking-wide md:text-lg">Fale Connosco</h1>
        <nav className="flex items-center gap-2 text-sm">
          <Link to="/" className="flex items-center gap-1.5 hover:text-white/80 transition-colors">
            <Home size={14} /><span>Início</span>
          </Link>
          <ChevronRight size={14} className="text-white/50" />
          <span className="text-white/70">Fale Connosco</span>
        </nav>
      </section>

      <div className="max-w-4xl px-6 py-16 mx-auto sm:px-8 sm:py-24">

        {/* Cabeçalho */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#2B8CAE] uppercase mb-3">
            Contacto
          </span>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Estamos à sua <span className="text-[#2B8CAE]">disposição</span>
          </h2>
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#2B8CAE] to-transparent mx-auto mb-4" />
          <p className="max-w-xl mx-auto text-sm leading-relaxed text-gray-500 sm:text-base">
            Entre em contacto connosco através de qualquer um dos canais abaixo.
            Respondemos em até 48 horas úteis.
          </p>
        </motion.div>

        {/* Cards de contacto */}
        <div className="grid grid-cols-1 gap-4 mb-10 sm:grid-cols-2">
          {contactos.map((c, i) => {
            const Icon = c.icon;
            const inner = (
              <motion.div
                {...fadeUp(i * 0.08)}
                whileHover={{ y: -3 }}
                className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-[#2B8CAE]/25 transition-all duration-300 flex items-center gap-5"
              >
                <div className="w-12 h-12 bg-[#2B8CAE]/10 border border-[#2B8CAE]/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#2B8CAE] group-hover:border-[#2B8CAE] transition-all duration-300">
                  <Icon className="w-5 h-5 text-[#2B8CAE] group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{c.label}</p>
                  <p className="text-sm font-semibold text-gray-900">{c.valor}</p>
                </div>
              </motion.div>
            );
            return c.href
              ? <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer">{inner}</a>
              : <div key={c.label}>{inner}</div>;
          })}
        </div>

        {/* Redes sociais */}
        <motion.div {...fadeUp(0.3)} className="text-center bg-white border border-gray-100 shadow-sm rounded-2xl p-7">
          <p className="mb-5 text-xs font-semibold tracking-widest text-gray-400 uppercase">Redes Sociais</p>
          <div className="flex justify-center gap-4">
            {redes.map((r) => {
              const Icon = r.icon;
              return (
                <a
                  key={r.label}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={r.label}
                  className="group w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center hover:bg-[#2B8CAE] hover:border-[#2B8CAE] transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-gray-400 transition-colors duration-300 group-hover:text-white" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div {...fadeUp(0.4)} className="mt-10 text-center">
          <p className="mb-5 text-sm text-gray-500">Prefere solicitar um serviço diretamente?</p>
          <Link to="/solicitar-servico">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white text-sm font-semibold rounded-xl shadow-md shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/45 transition-all duration-300"
            >
              Solicitar Serviço
            </motion.button>
          </Link>
        </motion.div>

      </div>
    </main>
  );
}