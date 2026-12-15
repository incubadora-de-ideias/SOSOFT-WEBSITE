import { useLanguage } from "../context/useLanguage";
import { translations } from "./translations";

export function useTranslation() {
  const { language } = useLanguage();
  return { t: translations[language], language };
}
