import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { useTranslation } from "../../i18n/useTranslations";
import { contactEmail } from "../../config/socialLinks";

/**
 * Página 404.
 *
 * A rota "*" devolvia um <div> com uma linha de texto, sem cabeçalho, sem
 * rodapé e sem saída: quem lá caísse tinha de escrever um endereço à mão.
 * Esta mostra para onde ir e diz o endereço que falhou, que é o que uma
 * pessoa precisa de copiar para nos avisar da ligação partida.
 */
export default function NotFound() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const nf = t.notFound;

  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-20 text-foreground sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[90px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          <Compass className="h-3.5 w-3.5" />
          {nf.code}
        </span>

        <h1 className="mt-6 text-3xl font-bold text-foreground sm:text-4xl">{nf.title}</h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground/70 sm:text-base">
          {nf.description}
        </p>

        <p className="mt-5 inline-block max-w-full truncate rounded-lg border border-foreground/10 bg-foreground/5 px-3 py-1.5 font-mono text-xs text-foreground/60">
          {pathname}
        </p>

        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
            {nf.suggestionsTitle}
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {nf.suggestions.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-block rounded-full border border-foreground/15 px-4 py-2 text-sm text-foreground/80 transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
        >
          <ArrowLeft className="h-4 w-4" />
          {nf.cta}
        </Link>

        <p className="mt-8 text-xs text-foreground/50">
          {nf.contact}{" "}
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(
              `Ligação partida: ${pathname}`,
            )}`}
            className="underline underline-offset-4 hover:text-primary"
          >
            {contactEmail}
          </a>
          .
        </p>
      </motion.div>
    </main>
  );
}
