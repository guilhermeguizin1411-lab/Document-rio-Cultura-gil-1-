/**
 * ============================================================
 *  MÍDIA DO DOCUMENTÁRIO  (imagens)
 * ============================================================
 *  Como usar:
 *   1. Coloque o arquivo dentro de  public/images/
 *   2. Confira se o nome do arquivo é igual ao de "src" abaixo
 *   3. Preencha alt (descrição para leitores de tela), caption (legenda)
 *      e credit (crédito/fonte).
 *
 *  Enquanto o arquivo não existir, o site mostra um quadro cinza
 *  escuro informando o nome exato do arquivo esperado.
 *  Nada quebra e não há erro 404.
 *
 *  Para trocar uma imagem: troque o arquivo na pasta (mesmo nome)
 *  OU mude o "src" aqui.
 * ============================================================
 */

export interface MediaItem {
  /** Caminho começando por /images/ (arquivo dentro de public/images/) */
  src: string;
  /** Descrição curta da imagem (acessibilidade) */
  alt: string;
  /** Legenda exibida abaixo da imagem (opcional) */
  caption?: string;
  /** Crédito ou fonte da imagem. Ex.: "Foto: Nome / Fonte" (opcional) */
  credit?: string;
  /** Proporção do quadro. Padrão: "16/9" */
  aspect?: "16/9" | "4/3" | "3/4" | "1/1" | "21/9";
}

export const media: Record<string, MediaItem> = {
  // ---------- Capítulo 2 ----------
  "cap-02-waterfall": {
    src: "/images/cap-02-waterfall.jpg",
    alt: "",
    caption: "",
    credit: "",
    aspect: "21/9",
  },

  // ---------- Capítulo 3 ----------
  "cap-03-manifesto": {
    src: "/images/cap-03-manifesto.jpg",
    alt: "",
    caption: "",
    credit: "",
  },

  // ---------- Capítulo 4 ----------
  "cap-04-scrum-framework": {
    src: "/images/cap-04-scrum-framework.jpg",
    alt: "",
    caption: "",
    credit: "",
  },

  // ---------- Capítulo 5 ----------
  "cap-05-scrum-master": {
    src: "/images/cap-05-scrum-master.jpg",
    alt: "",
    caption: "",
    credit: "",
  },

  // ---------- Capítulo 6 (entrevistas) ----------
  "cap-06-entrevista-1-foto": {
    src: "/images/cap-06-entrevista-1-foto.jpg",
    alt: "",
    caption: "",
    credit: "",
    aspect: "3/4",
  },
  "cap-06-entrevista-2-foto": {
    src: "/images/cap-06-entrevista-2-foto.jpg",
    alt: "",
    caption: "",
    credit: "",
    aspect: "3/4",
  },

  // ---------- Capítulo 7 ----------
  "cap-07-equipe-em-pratica": {
    src: "/images/cap-07-equipe-em-pratica.jpg",
    alt: "",
    caption: "",
    credit: "",
  },

  // ---------- Capítulo 8 ----------
  "cap-08-sintese": {
    src: "/images/cap-08-sintese.jpg",
    alt: "",
    caption: "",
    credit: "",
  },

  // ---------- Capítulo 9 ----------
  "cap-09-equipe": {
    src: "/images/cap-09-equipe.jpg",
    alt: "",
    caption: "",
    credit: "",
  },
};
