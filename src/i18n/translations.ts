export const translations = {
  pt: {
    nav: {
      about: "Sobre Nós",
      services: "Serviços",
      portfolio: "Portfólio",
      pages: "Páginas",
      requestService: "Solicitar Serviço",
      contactUs: "Fale connosco",
      home: "Início",
      preferences: "Preferências",
      quickNav: "Navegação rápida",
      contact: "Contacto",
      companyBlurb:
        "Somos uma empresa de tecnologia especializada no desenvolvimento de software e sistemas inovadores. Transformamos desafios do dia-a-dia em soluções inteligentes.",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      openPanel: "Abrir painel lateral",
      closePanel: "Fechar painel",
    },
  },
  en: {
    nav: {
      about: "About Us",
      services: "Services",
      portfolio: "Portfolio",
      pages: "Pages",
      requestService: "Request a Service",
      contactUs: "Get in touch",
      home: "Home",
      preferences: "Preferences",
      quickNav: "Quick navigation",
      contact: "Contact",
      companyBlurb:
        "We're a technology company specialized in developing innovative software and systems. We turn everyday challenges into smart solutions.",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      openPanel: "Open side panel",
      closePanel: "Close panel",
    },
  },
} as const;

export type TranslationKeys = typeof translations.pt;
