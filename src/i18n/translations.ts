import navPt from "./locales/pt/nav.json";
import homePt from "./locales/pt/home.json";
import servicesPt from "./locales/pt/service.json";
import aboutPt from "./locales/pt/about.json";
import servicesPagePt from "./locales/pt/servicePage.json";

import navEn from "./locales/en/nav.json";
import homeEn from "./locales/en/home.json";
import servicesEn from "./locales/en/service.json";
import aboutEn from "./locales/en/about.json";
import servicesPageEn from "./locales/en/servicesPage.json";

export const translations = {
  pt: { nav: navPt, home: homePt, services: servicesPt, about: aboutPt, servicesPage: servicesPagePt },
  en: { nav: navEn, home: homeEn, services: servicesEn, about: aboutEn, servicesPage: servicesPageEn },
};

export type TranslationKeys = typeof translations.pt;
