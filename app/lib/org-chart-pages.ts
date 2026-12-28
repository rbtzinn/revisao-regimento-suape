/**
 * Páginas do PDF do organograma (16/06/2026), exportadas como SVG em
 * `public/organograma-pdf`, e a posição de cada caixa clicável em pontos
 * do PDF. `nodeId` liga a caixa ao setor em `org-chart.ts`.
 *
 * Gerado a partir do PDF oficial; se o organograma mudar, exporte as
 * páginas de novo e atualize as caixas.
 *
 * A página da DGP (pagina-05.svg) foi redesenhada com as letras e a marca do
 * PDF para mostrar a estrutura revisada depois de 16/06/2026.
 */
export type PdfBox = { nodeId: string; x: number; y: number; w: number; h: number };

export type PdfPage = {
  id: string;
  /** Setor cuja caixa na página geral abre esta página. */
  rootId?: string;
  src: string;
  width: number;
  height: number;
  boxes: PdfBox[];
};

export const OVERVIEW_PAGE_ID = "geral";

export const PDF_PAGES: PdfPage[] = [
  {
    id: "geral",
    src: "/organograma-pdf/pagina-00.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "assembleia", x: 295.04, y: 120.41, w: 192.85, h: 29.39 },
      { nodeId: "conselho-administracao", x: 388.71, y: 164.52, w: 88.31, h: 24.08 },
      { nodeId: "conselho-autoridade-portuaria", x: 500.74, y: 164.65, w: 117.69, h: 24.08 },
      { nodeId: "conselho-fiscal", x: 235.55, y: 170.95, w: 79.38, h: 24.08 },
      { nodeId: "auditoria-interna", x: 340.9, y: 216.41, w: 79.38, h: 24.08 },
      { nodeId: "comite-auditoria", x: 449.25, y: 216.19, w: 79.38, h: 24.08 },
      { nodeId: "comite-elegibilidade", x: 226.41, y: 225.67, w: 82.05, h: 24.08 },
      { nodeId: "presidencia", x: 358.08, y: 276.71, w: 150.27, h: 24.08 },
      { nodeId: "conselho-etica", x: 289.62, y: 325.72, w: 95.56, h: 24.08 },
      { nodeId: "compliance", x: 480.85, y: 325.72, w: 95.56, h: 24.08 },
      { nodeId: "ouvidoria", x: 488.86, y: 372.79, w: 76.69, h: 24.08 },
      { nodeId: "daf", x: 50.09, y: 432.95, w: 107.44, h: 28.18 },
      { nodeId: "dinfra", x: 168.48, y: 432.89, w: 76.5, h: 27.79 },
      { nodeId: "dgi", x: 255.93, y: 432.82, w: 113.2, h: 28.18 },
      { nodeId: "dgp", x: 380.08, y: 432.82, w: 114.63, h: 28.18 },
      { nodeId: "dsi", x: 505.66, y: 433.2, w: 107.44, h: 28.18 },
      { nodeId: "drig", x: 624.04, y: 433.2, w: 91.22, h: 28.18 },
      { nodeId: "djur", x: 726.21, y: 433.2, w: 91.22, h: 28.18 },
    ],
  },
  {
    id: "presidencia-1",
    rootId: "presidencia",
    src: "/organograma-pdf/pagina-01.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "presidencia", x: 214.33, y: 130.84, w: 226.68, h: 36.33 },
      { nodeId: "compliance", x: 50.56, y: 239.82, w: 123.19, h: 30.71 },
      { nodeId: "aepg", x: 284.18, y: 239.68, w: 98.73, h: 31.27 },
      { nodeId: "coord-licitacoes", x: 180.49, y: 286.09, w: 98.73, h: 31.27 },
      { nodeId: "coord-planejamento-contratos", x: 283.2, y: 286.09, w: 98.73, h: 31.27 },
      { nodeId: "coord-compras", x: 386.58, y: 286.09, w: 98.73, h: 31.27 },
      { nodeId: "coord-monitoramento-contratos", x: 492.01, y: 286.09, w: 98.73, h: 31.27 },
      { nodeId: "ccom", x: 615.2, y: 286.09, w: 98.73, h: 31.27 },
      { nodeId: "assessoria-comunicacao", x: 679.49, y: 325.73, w: 98.73, h: 31.27 },
      { nodeId: "ger-compras", x: 387.03, y: 350.34, w: 98.73, h: 31.27 },
      { nodeId: "ger-planejamento-dados", x: 493.03, y: 350.34, w: 98.73, h: 31.27 },
      { nodeId: "cecom", x: 560.1, y: 420.76, w: 98.73, h: 31.27 },
      { nodeId: "cem", x: 671.08, y: 420.76, w: 98.73, h: 31.27 },
    ],
  },
  {
    id: "presidencia-2",
    rootId: "presidencia",
    src: "/organograma-pdf/pagina-02.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "presidencia", x: 308.17, y: 120.68, w: 231.19, h: 37.06 },
      { nodeId: "aepe", x: 64.66, y: 216.03, w: 122.48, h: 33.8 },
      { nodeId: "aeae", x: 447.41, y: 216.57, w: 126.22, h: 33.8 },
      { nodeId: "aeg", x: 641.81, y: 216.57, w: 126.22, h: 33.8 },
      { nodeId: "cgri", x: 256.26, y: 263.12, w: 121.58, h: 33.83 },
      { nodeId: "cev", x: 256.11, y: 309.44, w: 121.73, h: 33.8 },
      { nodeId: "csegp", x: 552.02, y: 309.2, w: 114.7, h: 33.8 },
      { nodeId: "ger-administrativa-csegp", x: 434.29, y: 383.84, w: 112.12, h: 33.88 },
      { nodeId: "ger-operacional-csegp", x: 552.39, y: 383.84, w: 112.12, h: 33.88 },
      { nodeId: "ger-seguranca-portuaria", x: 670.49, y: 384.88, w: 106.74, h: 33.88 },
      { nodeId: "ce-projetos-estrategicos", x: 64.66, y: 431.09, w: 122.48, h: 33.8 },
      { nodeId: "ceven", x: 193.64, y: 431.09, w: 122.48, h: 33.8 },
      { nodeId: "cege", x: 322.41, y: 431.09, w: 122.48, h: 33.8 },
    ],
  },
  {
    id: "djur",
    rootId: "djur",
    src: "/organograma-pdf/pagina-03.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "djur", x: 288.93, y: 168.52, w: 272.55, h: 43.68 },
      { nodeId: "ajdp", x: 15.03, y: 369.42, w: 126.8, h: 36.14 },
      { nodeId: "aji", x: 145.59, y: 369.42, w: 100.99, h: 36.14 },
      { nodeId: "ajsi", x: 252.34, y: 369.42, w: 110.05, h: 36.14 },
      { nodeId: "ajdgi", x: 367.79, y: 369.42, w: 110.05, h: 36.14 },
      { nodeId: "ajdgp", x: 483.68, y: 369.42, w: 110.05, h: 36.14 },
      { nodeId: "ajaaf", x: 600.25, y: 369.42, w: 110.05, h: 36.14 },
      { nodeId: "ajrig", x: 716.81, y: 369.42, w: 110.05, h: 36.14 },
    ],
  },
  {
    id: "drig",
    rootId: "drig",
    src: "/organograma-pdf/pagina-04.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "drig", x: 215.4, y: 149.95, w: 382.24, h: 47.67 },
      { nodeId: "aeri-drig", x: 96.46, y: 325.06, w: 204.34, h: 53.59 },
      { nodeId: "coord-relacoes-institucionais", x: 541.46, y: 358.42, w: 204.34, h: 53.59 },
      { nodeId: "ce-relacoes-externas", x: 96.1, y: 460.36, w: 204.34, h: 53.59 },
      { nodeId: "ce-relacoes-institucionais", x: 541.46, y: 460.36, w: 204.34, h: 53.59 },
    ],
  },
  {
    id: "dgp",
    rootId: "dgp",
    src: "/organograma-pdf/pagina-05.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "dgp", x: 262.85, y: 130.37, w: 324.09, h: 40.42 },
      { nodeId: "ato", x: 154.92, y: 232, w: 125.96, h: 39.89 },
      { nodeId: "aei", x: 568.92, y: 232, w: 125.96, h: 39.89 },
      { nodeId: "ctmop", x: 16.92, y: 322, w: 125.96, h: 39.89 },
      { nodeId: "cse", x: 154.92, y: 322, w: 125.96, h: 39.89 },
      { nodeId: "cerc", x: 292.92, y: 322, w: 125.96, h: 39.89 },
      { nodeId: "cpnp", x: 430.92, y: 322, w: 125.96, h: 39.89 },
      { nodeId: "ceec", x: 568.92, y: 322, w: 125.96, h: 39.89 },
      { nodeId: "ccp", x: 706.92, y: 322, w: 125.96, h: 39.89 },
      { nodeId: "ce-operacoes-portuarias", x: 36.92, y: 392, w: 125.96, h: 39.89 },
      { nodeId: "ce-trafego-maritimo", x: 36.92, y: 444, w: 125.96, h: 39.89 },
      { nodeId: "ce-concessoes", x: 706.92, y: 392, w: 125.96, h: 39.89 },
    ],
  },
  {
    id: "dinfra",
    rootId: "dinfra",
    src: "/organograma-pdf/pagina-06.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "dinfra", x: 280.28, y: 131.6, w: 229.6, h: 33.46 },
      { nodeId: "carq", x: 12.46, y: 265.07, w: 117.29, h: 37.15 },
      { nodeId: "ceom", x: 336.46, y: 264.96, w: 117.29, h: 37.15 },
      { nodeId: "cpri", x: 527.94, y: 265.07, w: 117.3, h: 37.15 },
      { nodeId: "cit", x: 712.14, y: 265.07, w: 117.29, h: 37.15 },
      { nodeId: "goport", x: 137.41, y: 361.33, w: 117.29, h: 35.32 },
      { nodeId: "goim", x: 261.68, y: 361.59, w: 117.29, h: 35.06 },
      { nodeId: "gco", x: 469.41, y: 361.59, w: 117.29, h: 35.06 },
      { nodeId: "ggcm", x: 618.69, y: 361.59, w: 117.29, h: 35.06 },
      { nodeId: "cearq", x: 12.46, y: 426.53, w: 117.29, h: 37.15 },
      { nodeId: "ceop-obras", x: 137.41, y: 427.44, w: 117.29, h: 35.45 },
      { nodeId: "ceoo", x: 470.86, y: 427.44, w: 117.29, h: 35.32 },
      { nodeId: "cemp", x: 337.04, y: 427.83, w: 117.29, h: 35.06 },
    ],
  },
  {
    id: "dsi",
    rootId: "dsi",
    src: "/organograma-pdf/pagina-07.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "dsi", x: 281.91, y: 112.79, w: 256.82, h: 44.15 },
      { nodeId: "casgf", x: 9.94, y: 290.47, w: 124.74, h: 39.12 },
      { nodeId: "cda", x: 150.99, y: 290.47, w: 124.74, h: 39.12 },
      { nodeId: "cpecm", x: 283.91, y: 289.83, w: 131.02, h: 39.12 },
      { nodeId: "cin", x: 561.2, y: 289.83, w: 131.02, h: 39.12 },
      { nodeId: "ctic", x: 700.93, y: 326.39, w: 131.02, h: 39.12 },
      { nodeId: "gsti", x: 700.93, y: 383.13, w: 131.02, h: 39.12 },
      { nodeId: "gesg", x: 421.16, y: 384.9, w: 131.02, h: 39.12 },
      { nodeId: "ggat", x: 77.62, y: 385.66, w: 123.54, h: 36.28 },
      { nodeId: "gml", x: 215.24, y: 427.08, w: 123.54, h: 36.92 },
    ],
  },
  {
    id: "daf",
    rootId: "daf",
    src: "/organograma-pdf/pagina-08.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "daf", x: 346.89, y: 146.4, w: 230.69, h: 39.66 },
      { nodeId: "cga", x: 469.28, y: 224.45, w: 82.08, h: 26.75 },
      { nodeId: "cof", x: 613.39, y: 289.45, w: 80.01, h: 25.09 },
      { nodeId: "cpp", x: 747.67, y: 289.45, w: 80.01, h: 25.09 },
      { nodeId: "crh", x: 95.58, y: 289.58, w: 87.44, h: 25.09 },
      { nodeId: "cpg", x: 313.91, y: 289.58, w: 87.44, h: 25.09 },
      { nodeId: "cad", x: 490.04, y: 290.09, w: 84.04, h: 25.09 },
      { nodeId: "app", x: 747.67, y: 321.43, w: 80.01, h: 25.09 },
      { nodeId: "gcc", x: 539.7, y: 333.36, w: 84.04, h: 25.09 },
      { nodeId: "gpg", x: 305.74, y: 333.73, w: 104.9, h: 24.97 },
      { nodeId: "cetd", x: 14.21, y: 394.29, w: 79.24, h: 25.36 },
      { nodeId: "cefp", x: 95.47, y: 394.29, w: 84.04, h: 25.09 },
      { nodeId: "ceaa", x: 182.15, y: 394.29, w: 84.04, h: 25.09 },
      { nodeId: "ceeg", x: 273.44, y: 394.29, w: 79.24, h: 25.36 },
      { nodeId: "cemgf", x: 356.48, y: 394.29, w: 84.04, h: 25.09 },
      { nodeId: "cetran", x: 533.16, y: 394.41, w: 79.24, h: 25.28 },
      { nodeId: "cecon", x: 699.27, y: 394.2, w: 79.24, h: 25.69 },
      { nodeId: "ceg", x: 444.87, y: 394.58, w: 84.04, h: 25.09 },
      { nodeId: "cear", x: 615.44, y: 394.8, w: 79.24, h: 25.09 },
    ],
  },
  {
    id: "dgi",
    rootId: "dgi",
    src: "/organograma-pdf/pagina-09.svg",
    width: 841.89,
    height: 595.28,
    boxes: [
      { nodeId: "dgi", x: 269.57, y: 156.04, w: 296.0, h: 40.12 },
      { nodeId: "aen", x: 449.1, y: 216.15, w: 146.44, h: 38.41 },
      { nodeId: "aeri-dgi", x: 449.02, y: 272.31, w: 146.44, h: 38.41 },
      { nodeId: "cdp", x: 168.63, y: 353.07, w: 146.44, h: 38.41 },
      { nodeId: "cim", x: 526.81, y: 353.07, w: 146.44, h: 38.41 },
      { nodeId: "gti", x: 346.82, y: 400.82, w: 146.44, h: 38.41 },
    ],
  },
];
