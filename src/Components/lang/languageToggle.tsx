import { motion } from "framer-motion";
import { useLanguage } from "../../context/useLanguage";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Selecionar idioma"
      className="relative flex items-center h-9 p-0.5 rounded-full bg-gray-50 dark:bg-neutral-800/70"
    >
      <motion.div
        className="absolute h-[calc(100%-4px)] w-[calc(50%-2px)] rounded-full bg-white dark:bg-neutral-700 shadow-sm"
        animate={{ left: language === "pt" ? 2 : "calc(50% + 2px)" }}
        transition={{ type: "spring", stiffness: 400, damping: 32 }}
      />

      <button
        onClick={() => setLanguage("pt")}
        aria-pressed={language === "pt"}
        className={`relative z-10 w-9 text-xs font-semibold transition-colors duration-200 ${
          language === "pt"
            ? "text-[#2B8CAE] dark:text-[#4FB0D6]"
            : "text-gray-400 dark:text-neutral-500"
        }`}
      >
        PT
      </button>
      <button
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`relative z-10 w-9 text-xs font-semibold transition-colors duration-200 ${
          language === "en"
            ? "text-[#2B8CAE] dark:text-[#4FB0D6]"
            : "text-gray-400 dark:text-neutral-500"
        }`}
      >
        EN
      </button>
    </div>
  );
}
