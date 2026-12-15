/**
 * Perfis oficiais da SOSOFT.
 *
 * Só entram aqui contas confirmadas. O rodapé mostrava seis ícones — LinkedIn,
 * GitHub, YouTube e Twitter entre eles — todos com `href="#"`, o que prometia
 * ao visitante presenças que ninguém confirmou que existem. Uma conta nova
 * acrescenta-se a esta lista e aparece no rodapé sem tocar no componente.
 *
 * O `id` identifica o ícone no rodapé; o rótulo visível vem das traduções.
 */
export type SocialNetwork = "facebook" | "instagram";

export interface SocialProfile {
  readonly id: SocialNetwork;
  readonly url: string;
  /** Cor da marca da rede, usada no estado de rato em cima. */
  readonly brandColor: string;
}

export const socialProfiles: readonly SocialProfile[] = [
  {
    id: "facebook",
    url: "https://www.facebook.com/sosoft.ao",
    brandColor: "#1877f2",
  },
  {
    id: "instagram",
    url: "https://www.instagram.com/sosoft.ao",
    brandColor: "#e4405f",
  },
];

/** Endereço institucional, o mesmo que consta do JSON-LD em index.html. */
export const contactEmail = "geral@sosoft.ao";
