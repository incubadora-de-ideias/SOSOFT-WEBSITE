import { useState } from "react";
import { motion, AnimatePresence, type Transition } from "framer-motion";
import {
  FileText, Home, ChevronRight, ArrowRight, CheckCircle,
  AlertCircle, User, Phone, Mail, Building2, MapPin, Briefcase,
  MessageSquare, Clock,
} from "lucide-react";
import { Link } from "react-router-dom";

// ─── Types ────────────────────────────────────────────────────────────────────
interface FormData {
  primeiroNome: string;
  sobrenome: string;
  telefone: string;
  email: string;
  empresa: string;
  pais: string;
  municipio: string;
  servico: string;
  descricao: string;
}

type Errors = Partial<Record<keyof FormData, string>>;

const INIT: FormData = {
  primeiroNome: "", sobrenome: "", telefone: "", email: "",
  empresa: "", pais: "", municipio: "", servico: "", descricao: "",
};

// ─── Dados ────────────────────────────────────────────────────────────────────
const PAISES = [
  "Angola"
];

const MUNICIPIOS_LUANDA = [
  "Belas", "Cacuaco", "Cazenga", "Icolo e Bengo", "Kilamba Kiaxi",
  "Luanda", "Maianga", "Musseque", "Quiçama", "Rangel", "Talatona", "Viana",
];

const SERVICOS = [
  "Criação de Cartões de Identificação",
  "Desenvolvimento e Programação",
  "Infraestrutura e Redes",
  "Serviços em Nuvem",
  "Consultoria e Suporte Técnico",
  "Design e Identidade Visual",
  "Outro / Projecto personalizado",
];

// ─── Validação ────────────────────────────────────────────────────────────────
const validateForm = (data: FormData): Errors => {
  const e: Errors = {};
  if (!data.primeiroNome.trim())     e.primeiroNome = "O primeiro nome é obrigatório.";
  if (!data.sobrenome.trim())        e.sobrenome    = "O sobrenome é obrigatório.";
  if (!data.telefone.trim())
    e.telefone = "O telefone é obrigatório.";
  else if (data.telefone.replace(/\D/g, "").length < 9)
    e.telefone = "Insira um número válido.";
  if (!data.email.trim())
    e.email = "O email é obrigatório.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    e.email = "Insira um email válido.";
  if (!data.pais)                    e.pais     = "Selecione o país.";
  if (!data.municipio)               e.municipio = "Selecione o município.";
  if (!data.servico)                 e.servico   = "Selecione o serviço.";
  return e;
};

// ─── Helpers de animação ──────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" } as Transition,
});

const fadeUpView = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: "easeOut" } as Transition,
});

// ─── Field wrapper ────────────────────────────────────────────────────────────
interface FieldProps {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

const Field = ({ label, required, hint, error, children }: FieldProps) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-semibold tracking-wider text-gray-600 uppercase">
      {label}
      {required && <span className="text-[#2B8CAE] ml-0.5">*</span>}
    </label>
    {children}
    {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
    <AnimatePresence mode="wait">
      {error && (
        <motion.p
          key={error}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 } as Transition}
          className="flex items-center gap-1.5 text-xs text-red-500"
        >
          <AlertCircle className="flex-shrink-0 w-3 h-3" />
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

// ─── Input class helpers ──────────────────────────────────────────────────────
const ic = (error?: string) =>
  `w-full px-4 py-3 bg-white border rounded-xl text-sm text-gray-800 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
    error ? "border-red-300 focus:ring-red-300 bg-red-50/30" : "border-gray-200 focus:ring-[#2B8CAE]/40"
  }`;

const sc = (error?: string) =>
  `w-full px-4 py-3 bg-white border rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 cursor-pointer appearance-none ${
    error ? "border-red-300 focus:ring-red-300 bg-red-50/30" : "border-gray-200 focus:ring-[#2B8CAE]/40"
  }`;

// ─── Componente principal ─────────────────────────────────────────────────────
export default function SolicitarServico() {
  const [data, setData]           = useState<FormData>(INIT);
  const [errors, setErrors]       = useState<Errors>({});
  const [showBanner, setShowBanner] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);
  const [shake, setShake]           = useState(false);

  const set = (k: keyof FormData, v: string) => {
    setData(prev => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors(prev => { const n = { ...prev }; delete n[k]; return n; });
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateForm(data);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setShowBanner(true);
      triggerShake();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const errorCount = Object.keys(errors).length;

  // ── Ecrã de sucesso ─────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <main className="flex items-center justify-center min-h-screen px-4 py-20 text-gray-800 bg-white mt-14 md:mt-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 } as Transition}
          className="w-full max-w-lg text-center"
        >
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-[#2B8CAE]/15 rounded-full blur-2xl scale-150" />
            <div className="relative w-20 h-20 bg-gradient-to-br from-[#2B8CAE] to-[#237093] rounded-full flex items-center justify-center shadow-xl shadow-[#2B8CAE]/30 mx-auto">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
          </div>

          <h1 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            Pedido <span className="text-[#2B8CAE]">Enviado!</span>
          </h1>
          <p className="mb-8 text-sm leading-relaxed text-gray-500 sm:text-base">
            Recebemos a sua solicitação com sucesso. A equipa SOSOFT irá
            analisar o pedido e entrar em contacto em até{" "}
            <strong className="text-gray-800">48 horas úteis</strong>.
          </p>

          <div className="p-6 mb-8 text-left border border-gray-100 bg-gray-50 rounded-2xl">
            <p className="mb-4 text-xs font-semibold tracking-wider text-gray-400 uppercase">
              Próximos passos
            </p>
            {[
              { icon: Mail,  t: "Confirmação por email",     s: "Receberá um email de confirmação em breve" },
              { icon: Clock, t: "Análise em 48 horas",       s: "A equipa avalia e prepara uma proposta" },
              { icon: Phone, t: "Contacto para orçamento",   s: "Entraremos em contacto para agendar reunião" },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className={`flex items-start gap-4 ${i < 2 ? "pb-4 mb-4 border-b border-gray-100" : ""}`}>
                  <div className="w-9 h-9 bg-[#2B8CAE]/10 border border-[#2B8CAE]/15 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#2B8CAE]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{step.t}</p>
                    <p className="text-xs text-gray-500">{step.s}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white font-semibold rounded-xl shadow-md shadow-[#2B8CAE]/25 transition-all duration-300 text-sm"
            >
              Voltar ao Início
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>
      </main>
    );
  }

  // ── Formulário ──────────────────────────────────────────────────────────────
  return (
    <main className="text-gray-800 bg-gray-50 mt-14 md:mt-14">

      {/* Barra superior */}
      <section className="w-full h-14 bg-[#2B8CAE] flex items-center justify-between px-6 md:px-10 text-white">
        <motion.h1
          {...fadeUp(0)}
          className="text-base font-semibold tracking-wide md:text-lg"
        >
          Solicitar Serviço
        </motion.h1>

        <motion.nav
          {...fadeUp(0.05)}
          className="flex items-center gap-2 text-sm"
        >
          <Link to="/" className="flex items-center gap-1.5 hover:text-white/80 transition-colors duration-200">
            <Home size={14} />
            <span>Início</span>
          </Link>
          <ChevronRight size={14} className="text-white/50" />
          <span className="text-white/70">Solicitar Serviço</span>
        </motion.nav>
      </section>

      {/* Intro banner */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-4xl px-6 py-10 mx-auto sm:px-8 sm:py-14">
          <motion.div
            {...fadeUp(0.1)}
            className="flex flex-col items-start gap-6 sm:flex-row sm:items-center"
          >
            <div className="w-14 h-14 bg-[#2B8CAE]/10 border border-[#2B8CAE]/15 rounded-2xl flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-[#2B8CAE]" />
            </div>
            <div>
              <h2 className="mb-1 text-xl font-bold text-gray-900 sm:text-2xl">
                Solicitação de Serviços da SOSOFT
              </h2>
              <p className="text-sm leading-relaxed text-gray-500">
                Preencha o formulário abaixo para oficializar o seu pedido.
                Campos com <span className="text-[#2B8CAE] font-semibold">*</span> são obrigatórios.
              </p>
            </div>
          </motion.div>

          {/* Processo rápido */}
          <motion.div
            {...fadeUpView(0.15)}
            className="grid grid-cols-3 gap-4 mt-8"
          >
            {[
              { icon: FileText, t: "Preencha o formulário" },
              { icon: Clock,    t: "Receba resposta em 48h" },
              { icon: CheckCircle, t: "Finalize o Pedido" },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="text-center group">
                  <div className="w-10 h-10 bg-[#2B8CAE]/8 border border-[#2B8CAE]/15 rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:bg-[#2B8CAE] group-hover:border-[#2B8CAE] transition-all duration-300">
                    <Icon className="w-4 h-4 text-[#2B8CAE] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="text-xs leading-snug text-gray-500">{s.t}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Formulário */}
      <section className="max-w-4xl px-4 py-12 mx-auto sm:px-6 sm:py-16">

        {/* Error banner */}
        <AnimatePresence>
          {showBanner && errorCount > 0 && (
            <motion.div
              key="error-banner"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 } as Transition}
              className="flex items-center gap-3 px-5 py-3.5 bg-red-50 border border-red-200 rounded-xl mb-6"
            >
              <AlertCircle className="flex-shrink-0 w-4 h-4 text-red-500" />
              <p className="text-xs font-semibold text-red-700">
                {errorCount === 1
                  ? "Existe 1 campo obrigatório por preencher."
                  : `Existem ${errorCount} campos obrigatórios por preencher.`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          {...fadeUpView(0)}
          className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-2xl"
        >
          {/* Header do formulário */}
          <div className="py-6 border-b border-gray-100 px-7 sm:px-9 bg-gray-50/50">
            <h3 className="text-base font-bold text-gray-900">
              Detalhes da Solicitação
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Preencha todos os campos assinalados com *
            </p>
          </div>

          <form onSubmit={handleSubmit} className="py-8 space-y-6 px-7 sm:px-9">

            {/* Nome e Sobrenome */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Primeiro nome" required error={errors.primeiroNome}>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Ex: João"
                    className={ic(errors.primeiroNome) + " pl-10"}
                    value={data.primeiroNome}
                    onChange={e => set("primeiroNome", e.target.value)}
                  />
                </div>
              </Field>

              <Field label="Sobrenome" required error={errors.sobrenome}>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Ex: Manuel"
                    className={ic(errors.sobrenome) + " pl-10"}
                    value={data.sobrenome}
                    onChange={e => set("sobrenome", e.target.value)}
                  />
                </div>
              </Field>
            </div>

            {/* Telefone e Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Telefone / WhatsApp" required error={errors.telefone}>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <input
                    type="tel"
                    placeholder="+244 9XX XXX XXX"
                    className={ic(errors.telefone) + " pl-10"}
                    value={data.telefone}
                    onChange={e => set("telefone", e.target.value)}
                  />
                </div>
              </Field>

              <Field label="Email" required error={errors.email}>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                  <input
                    type="email"
                    placeholder="nome@email.com"
                    className={ic(errors.email) + " pl-10"}
                    value={data.email}
                    onChange={e => set("email", e.target.value)}
                  />
                </div>
              </Field>
            </div>

            {/* Empresa */}
            <Field label="Nome da empresa" hint="Opcional">
              <div className="relative">
                <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Nome da empresa (se aplicável)"
                  className={ic() + " pl-10"}
                  value={data.empresa}
                  onChange={e => set("empresa", e.target.value)}
                />
              </div>
            </Field>

            {/* País e Município */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="País ou Região" required error={errors.pais}>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none z-10" />
                  <select
                    className={sc(errors.pais) + " pl-10"}
                    value={data.pais}
                    onChange={e => set("pais", e.target.value)}
                  >
                    <option value="">Selecione o país</option>
                    {PAISES.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </Field>

              <Field label="Município" required error={errors.municipio}>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none z-10" />
                  <select
                    className={sc(errors.municipio) + " pl-10"}
                    value={data.municipio}
                    onChange={e => set("municipio", e.target.value)}
                  >
                    <option value="">Selecione o município</option>
                    {MUNICIPIOS_LUANDA.map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
              </Field>
            </div>

            {/* Serviço */}
            <Field label="Serviço a solicitar" required error={errors.servico}>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 pointer-events-none z-10" />
                <select
                  className={sc(errors.servico) + " pl-10"}
                  value={data.servico}
                  onChange={e => set("servico", e.target.value)}
                >
                  <option value="">Selecione o serviço</option>
                  {SERVICOS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </Field>

            {/* Descrição adicional */}
            <Field label="Descrição adicional" hint="Opcional — descreva com mais detalhe o que pretende">
              <div className="relative">
                <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-300 pointer-events-none" />
                <textarea
                  rows={4}
                  placeholder="Descreva o seu projecto, necessidades específicas ou qualquer informação relevante..."
                  className={ic() + " pl-10 resize-none"}
                  value={data.descricao}
                  onChange={e => set("descricao", e.target.value)}
                />
              </div>
            </Field>

            {/* Botão submit */}
            <div className="flex flex-col items-center justify-between gap-4 pt-6 border-t border-gray-100 sm:flex-row">
              <p className="text-xs text-gray-400">
                Os seus dados são tratados com total confidencialidade.
              </p>

              <motion.button
                type="submit"
                disabled={submitting}
                animate={shake ? { x: [-6, 6, -5, 5, -3, 3, 0] } : {}}
                transition={{ duration: 0.4 } as Transition}
                whileHover={!submitting ? { scale: 1.04 } : {}}
                whileTap={!submitting ? { scale: 0.97 } : {}}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#2B8CAE] to-[#237093] text-white text-sm font-semibold rounded-xl shadow-md shadow-[#2B8CAE]/25 hover:shadow-[#2B8CAE]/45 disabled:opacity-70 disabled:cursor-wait transition-all duration-300 whitespace-nowrap"
              >
                {submitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" } as Transition}
                      className="w-4 h-4 border-2 rounded-full border-white/30 border-t-white"
                    />
                    A enviar...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    Enviar Solicitação
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </section>
    </main>
  );
}