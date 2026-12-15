// pages/SolicitarServico.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, ArrowRight, CheckCircle,
  AlertCircle, User, Phone, Mail, Building2, MapPin, Briefcase,
  MessageSquare, Clock, Sparkles, Shield, Users, Award
} from "lucide-react";
import { Link } from "react-router-dom";
import { useScroll, useSpring } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Select as ShadcnSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../Components/ui/select";
import { useTranslation } from "../../i18n/useTranslations";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TYPES & DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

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

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. COMPONENTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ─── Gradient Text ────────────────────────────────────────────────────────────
const GradientText = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-linear-to-r from-primary to-(--sosoft-secondary) bg-clip-text text-transparent">
    {children}
  </span>
);

// ─── Select ───────────────────────────────────────────────────────────────────
interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  error?: string;
  icon?: React.ElementType;
  className?: string;
}

const Select = ({ value, onChange, options, placeholder, error, icon: Icon, className = "" }: SelectProps) => (
  <ShadcnSelect
    value={value || null}
    onValueChange={(nextValue) => onChange(nextValue ?? "")}
  >
    <SelectTrigger
      aria-invalid={Boolean(error)}
      className={`h-12 w-full rounded-xl bg-background/80 px-4 text-foreground shadow-sm ${error
        ? "border-red-300 bg-red-50/30 focus-visible:border-red-300 focus-visible:ring-red-300/20 dark:bg-red-500/5"
        : "border-border hover:border-primary/50 hover:bg-accent/20 focus-visible:border-primary focus-visible:ring-primary/20"
        } ${className}`}
    >
      {Icon && <Icon size={16} className="text-muted-foreground" />}
      <SelectValue placeholder={placeholder} />
    </SelectTrigger>
    <SelectContent align="start">
      {options.map((option) => (
        <SelectItem key={option} value={option}>
          {option}
        </SelectItem>
      ))}
    </SelectContent>
  </ShadcnSelect>
);

const Input = ({
  icon: Icon,
  error,
  className = "",
  ...props
}: {
  icon?: React.ElementType;
  error?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="relative">
    {Icon && (
      <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
    )}
    <input
      className={`w-full px-4 py-3 bg-background border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${Icon ? "pl-10" : ""
        } ${error ? "border-red-300 focus:ring-red-300 bg-red-50/30 dark:bg-red-500/5" : "border-border focus:ring-primary/40"
        } ${className}`}
      {...props}
    />
  </div>
);

// ─── Textarea ─────────────────────────────────────────────────────────────────
const Textarea = ({
  icon: Icon,
  error,
  className = "",
  ...props
}: {
  icon?: React.ElementType;
  error?: string;
  className?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <div className="relative">
    {Icon && (
      <Icon size={16} className="absolute left-3.5 top-3.5 text-muted-foreground pointer-events-none" />
    )}
    <textarea
      className={`w-full px-4 py-3 bg-background border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 resize-none ${Icon ? "pl-10" : ""
        } ${error ? "border-red-300 focus:ring-red-300 bg-red-50/30 dark:bg-red-500/5" : "border-border focus:ring-primary/40"
        } ${className}`}
      {...props}
    />
  </div>
);

// ─── Field ────────────────────────────────────────────────────────────────────
const Field = ({
  label,
  required,
  hint,
  error,
  children
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-semibold tracking-wider text-muted-foreground uppercase">
      {label}
      {required && <span className="text-primary ml-0.5">*</span>}
    </label>
    {children}
    {hint && !error && <p className="text-xs text-muted-foreground/60">{hint}</p>}
    <AnimatePresence mode="wait">
      {error && (
        <motion.p
          key={error}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-1.5 text-xs text-red-500"
        >
          <AlertCircle className="shrink-0 w-3 h-3" />
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

// ─── Hero Section ─────────────────────────────────────────────────────────────
const HeroSection = () => {
  const { t } = useTranslation();

  const STATS = [
    { icon: Users, value: "50+", label: t.solicitarServico.hero.stats.clients },
    { icon: Award, value: "98%", label: t.solicitarServico.hero.stats.satisfaction },
    { icon: Clock, value: "48h", label: t.solicitarServico.hero.stats.response },
  ];

  return (
    <section className="relative flex items-center min-h-[70vh] overflow-hidden bg-(--surface-dark)">
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-primary to-transparent" />

      <div className="absolute rounded-full -top-32 -right-32 w-96 h-96 bg-primary/10 blur-3xl" />
      <div className="absolute rounded-full -bottom-32 -left-32 w-80 h-80 bg-(--sosoft-secondary)/10 blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #2B8CAE 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10 w-full max-w-5xl px-6 py-16 mx-auto sm:py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6"
          >
            <Sparkles size={14} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-white/80">{t.solicitarServico.hero.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold leading-[1.15] text-white sm:text-5xl md:text-6xl"
          >
            {t.solicitarServico.hero.titlePart1}{" "}
            <GradientText>{t.solicitarServico.hero.titleHighlight}</GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl mt-4 text-base leading-relaxed text-gray-300 sm:text-lg"
          >
            {t.solicitarServico.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-6 mt-6"
          >
            {STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.08, type: "spring" }}
                  className="flex items-center gap-2"
                >
                  <Icon size={16} className="text-primary" />
                  <div>
                    <div className="text-sm font-bold text-white">{stat.value}</div>
                    <div className="text-[10px] text-white/40">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ─── Success Screen ───────────────────────────────────────────────────────────
const SuccessScreen = () => {
  const { t } = useTranslation();

  const STEPS = [
    { icon: Mail, title: t.solicitarServico.success.steps.confirmation.title, subtitle: t.solicitarServico.success.steps.confirmation.subtitle },
    { icon: Clock, title: t.solicitarServico.success.steps.analysis.title, subtitle: t.solicitarServico.success.steps.analysis.subtitle },
    { icon: Phone, title: t.solicitarServico.success.steps.contact.title, subtitle: t.solicitarServico.success.steps.contact.subtitle },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="w-full max-w-lg text-center"
    >
      <div className="relative inline-block mb-8">
        <div className="absolute inset-0 bg-primary/15 rounded-full blur-2xl scale-150" />
        <div className="relative w-20 h-20 bg-linear-to-br from-primary to-(--sosoft-secondary) rounded-full flex items-center justify-center shadow-xl shadow-primary/30 mx-auto">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
      </div>

      <h1 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
        {t.solicitarServico.success.title}{" "}
        <GradientText>{t.solicitarServico.success.highlight}</GradientText>
      </h1>
      <p className="mb-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {t.solicitarServico.success.description}{" "}
        <strong className="text-foreground">{t.solicitarServico.success.descriptionStrong}</strong>.
      </p>

      <div className="p-6 mb-8 text-left bg-card border border-border rounded-2xl">
        <p className="mb-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {t.solicitarServico.success.steps.title}
        </p>
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={i} className={`flex items-start gap-4 ${i < 2 ? "pb-4 mb-4 border-b border-border" : ""}`}>
              <div className="w-9 h-9 bg-primary/10 border border-primary/15 rounded-xl flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{step.title}</p>
                <p className="text-xs text-muted-foreground">{step.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      <Link to="/">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-linear-to-r from-primary to-(--sosoft-secondary) text-white font-semibold rounded-xl shadow-md shadow-primary/25 transition-all duration-300 text-sm"
        >
          {t.solicitarServico.success.cta}
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </Link>
    </motion.div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. MAIN COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function SolicitarServico() {
  const { t } = useTranslation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const [data, setData] = useState<FormData>(INIT);
  const [errors, setErrors] = useState<Errors>({});
  const [showBanner, setShowBanner] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [shake, setShake] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const PAISES = t.solicitarServico.form.countries;
  const MUNICIPIOS_LUANDA = t.solicitarServico.form.municipalities;
  const SERVICOS = t.solicitarServico.form.services;

  const set = (k: keyof FormData, v: string) => {
    setData(prev => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors(prev => { const n = { ...prev }; delete n[k]; return n; });
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const validateForm = (data: FormData): Errors => {
    const e: Errors = {};
    if (!data.primeiroNome.trim()) e.primeiroNome = t.solicitarServico.form.fields.firstName.error;
    if (!data.sobrenome.trim()) e.sobrenome = t.solicitarServico.form.fields.lastName.error;
    if (!data.telefone.trim()) e.telefone = t.solicitarServico.form.fields.phone.error;
    else if (data.telefone.replace(/\D/g, "").length < 9) e.telefone = t.solicitarServico.form.fields.phone.errorInvalid;
    if (!data.email.trim()) e.email = t.solicitarServico.form.fields.email.error;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = t.solicitarServico.form.fields.email.errorInvalid;
    if (!data.pais) e.pais = t.solicitarServico.form.fields.country.error;
    if (!data.municipio) e.municipio = t.solicitarServico.form.fields.municipality.error;
    if (!data.servico) e.servico = t.solicitarServico.form.fields.service.error;
    return e;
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
    setSubmitError("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("A integração de email ainda não está configurada.");
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: "geral@sosoft.ao",
          primeiro_nome: data.primeiroNome,
          sobrenome: data.sobrenome,
          telefone: data.telefone,
          email: data.email,
          empresa: data.empresa || "Não informada",
          pais: data.pais,
          municipio: data.municipio,
          servico: data.servico,
          descricao: data.descricao || "Não informada",
        },
        publicKey,
      );

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Erro ao enviar solicitação:", error);
      setSubmitError(t.solicitarServico.form.submit.error);
      triggerShake();
    } finally {
      setSubmitting(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  // ── Success ──────────────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="relative overflow-x-hidden bg-background text-foreground min-h-screen flex items-center justify-center px-4 py-20">
        <motion.div className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary" style={{ scaleX }} />
        <SuccessScreen />
      </div>
    );
  }

  // ── Form ─────────────────────────────────────────────────────────────────────
  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      <motion.div className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-primary" style={{ scaleX }} />

      <HeroSection />

      <section className="max-w-4xl px-4 py-12 mx-auto sm:px-6 sm:py-16">
        {/* Error Banner */}
        <AnimatePresence>
          {showBanner && errorCount > 0 && (
            <motion.div
              key="error-banner"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 px-5 py-3.5 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl mb-6"
            >
              <AlertCircle className="shrink-0 w-4 h-4 text-red-500" />
              <p className="text-xs font-semibold text-red-700 dark:text-red-400">
                {errorCount === 1
                  ? t.solicitarServico.form.submit.errorCount.single
                  : t.solicitarServico.form.submit.errorCount.multiple.replace("{count}", String(errorCount))}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {submitError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 px-5 py-3.5 mb-6 text-xs font-semibold text-red-700 border border-red-200 rounded-xl bg-red-50 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
            >
              <AlertCircle className="shrink-0 w-4 h-4" />
              {submitError}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden bg-card border border-border rounded-2xl shadow-sm"
        >
          {/* Form Header */}
          <div className="py-6 border-b border-border px-7 sm:px-9 bg-muted/20">
            <h3 className="text-base font-bold text-foreground">{t.solicitarServico.form.header.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{t.solicitarServico.form.header.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="py-8 space-y-6 px-7 sm:px-9">
            {/* Nome e Sobrenome */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label={t.solicitarServico.form.fields.firstName.label} required error={errors.primeiroNome}>
                <Input
                  icon={User}
                  placeholder={t.solicitarServico.form.fields.firstName.placeholder}
                  error={errors.primeiroNome}
                  value={data.primeiroNome}
                  onChange={e => set("primeiroNome", e.target.value)}
                />
              </Field>

              <Field label={t.solicitarServico.form.fields.lastName.label} required error={errors.sobrenome}>
                <Input
                  icon={User}
                  placeholder={t.solicitarServico.form.fields.lastName.placeholder}
                  error={errors.sobrenome}
                  value={data.sobrenome}
                  onChange={e => set("sobrenome", e.target.value)}
                />
              </Field>
            </div>

            {/* Telefone e Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label={t.solicitarServico.form.fields.phone.label} required error={errors.telefone}>
                <Input
                  icon={Phone}
                  type="tel"
                  placeholder={t.solicitarServico.form.fields.phone.placeholder}
                  error={errors.telefone}
                  value={data.telefone}
                  onChange={e => set("telefone", e.target.value)}
                />
              </Field>

              <Field label={t.solicitarServico.form.fields.email.label} required error={errors.email}>
                <Input
                  icon={Mail}
                  type="email"
                  placeholder={t.solicitarServico.form.fields.email.placeholder}
                  error={errors.email}
                  value={data.email}
                  onChange={e => set("email", e.target.value)}
                />
              </Field>
            </div>

            {/* Empresa */}
            <Field
              label={t.solicitarServico.form.fields.company.label}
              hint={t.solicitarServico.form.fields.company.hint}
            >
              <Input
                icon={Building2}
                placeholder={t.solicitarServico.form.fields.company.placeholder}
                value={data.empresa}
                onChange={e => set("empresa", e.target.value)}
              />
            </Field>

            {/* País e Município */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label={t.solicitarServico.form.fields.country.label} required error={errors.pais}>
                <Select
                  icon={MapPin}
                  value={data.pais}
                  onChange={(v) => set("pais", v)}
                  options={PAISES}
                  placeholder={t.solicitarServico.form.fields.country.placeholder}
                  error={errors.pais}
                />
              </Field>

              <Field label={t.solicitarServico.form.fields.municipality.label} required error={errors.municipio}>
                <Select
                  icon={MapPin}
                  value={data.municipio}
                  onChange={(v) => set("municipio", v)}
                  options={MUNICIPIOS_LUANDA}
                  placeholder={t.solicitarServico.form.fields.municipality.placeholder}
                  error={errors.municipio}
                />
              </Field>
            </div>

            {/* Serviço */}
            <Field label={t.solicitarServico.form.fields.service.label} required error={errors.servico}>
              <Select
                icon={Briefcase}
                value={data.servico}
                onChange={(v) => set("servico", v)}
                options={SERVICOS}
                placeholder={t.solicitarServico.form.fields.service.placeholder}
                error={errors.servico}
              />
            </Field>

            {/* Descrição */}
            <Field
              label={t.solicitarServico.form.fields.description.label}
              hint={t.solicitarServico.form.fields.description.hint}
            >
              <Textarea
                icon={MessageSquare}
                rows={4}
                placeholder={t.solicitarServico.form.fields.description.placeholder}
                value={data.descricao}
                onChange={e => set("descricao", e.target.value)}
              />
            </Field>

            {/* Submit */}
            <div className="flex flex-col items-center justify-between gap-4 pt-6 border-t border-border sm:flex-row">
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Shield size={12} className="text-primary" />
                {t.solicitarServico.form.submit.privacy}
              </p>

              <motion.button
                type="submit"
                disabled={submitting}
                animate={shake ? { x: [-6, 6, -5, 5, -3, 3, 0] } : {}}
                transition={{ duration: 0.4 }}
                whileHover={!submitting ? { scale: 1.04 } : {}}
                whileTap={!submitting ? { scale: 0.97 } : {}}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-linear-to-r from-primary to-(--sosoft-secondary) text-white text-sm font-semibold rounded-xl shadow-md shadow-primary/25 hover:shadow-primary/45 disabled:opacity-70 disabled:cursor-wait transition-all duration-300 whitespace-nowrap"
              >
                {submitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 rounded-full border-white/30 border-t-white"
                    />
                    {t.solicitarServico.form.submit.sending}
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    {t.solicitarServico.form.submit.button}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
