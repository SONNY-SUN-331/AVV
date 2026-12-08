export type Lang = 'no' | 'en' | 'zh';

export type PatternId = 'typleband' | 'kross' | 'bolge';

export type ColorwayId = 'natur-rod' | 'natur-skog' | 'kull-ull';

export const REAL_IMAGES = {
  // Craft & Heritage Editorial Photography
  heritageLoomCraft: '/src/assets/images/heritage_grindvev_craft_1795541663619.jpg',

  // Typleband Watch Strap (20 mm) — 3 dedicated colourway wrist scenes
  wristTyplebandFireside: '/src/assets/images/wrist_typleband_fireside_1795541037088.jpg',
  wristTyplebandMeadow: '/src/assets/images/wrist_typleband_meadow_1795541036645.jpg',
  wristTyplebandFjordstone: '/src/assets/images/wrist_typleband_fjordstone_1795541037011.jpg',

  // Typleband Watch Strap — 3 dedicated upright studio front renders
  studioWatchRed: '/src/assets/images/studio_watch_front_1795540518203.jpg',
  studioWatchForest: '/src/assets/images/studio_watch_front_forest_1795541037736.jpg',
  studioWatchCharcoal: '/src/assets/images/studio_watch_front_charcoal_1795541038020.jpg',

  // Bølge Wave Watch Strap (20 mm) — 2 dedicated colourway wrist renders
  wristBolgeFjord: '/src/assets/images/wrist_bolge_fjord_1795540517686.jpg',
  wristBolgeBrown: '/src/assets/images/wrist_bolge_brown_1795541663341.jpg',

  // Skog Woven Bracelet (9 mm) — 2 dedicated colourway wrist renders
  wristBraceletFjord: '/src/assets/images/wrist_bracelet_fjord_1795540515641.jpg',
  wristBraceletBrown: '/src/assets/images/wrist_bracelet_brown_1795541662417.jpg',

  // Kross Carry Strap (25 mm) — 2 clean studio product renders
  bagKrossForest: '/src/assets/images/bag_kross_forest_1795541660334.jpg',
  bagKrossBrown: '/src/assets/images/bag_kross_brown_1795541660985.jpg',

  // Wool Macro Close-Ups
  macroWoolRed: '/src/assets/images/macro_wool_weave_1795540518849.jpg',
  macroWoolForest: '/src/assets/images/macro_wool_forest_1795541038815.jpg',
} as const;

export interface Colorway {
  id: ColorwayId;
  name: Record<Lang, string>;
  warpHex: string;
  patternHex: string;
  borderHex: string;
  weftHex: string;
  macroImage: string;
}

export interface PatternSpec {
  id: PatternId;
  name: string;
  region: Record<Lang, string>;
  technique: Record<Lang, string>;
  materials: Record<Lang, string>;
  widthMm: number;
  warpCount: number;
  source: string;
  originNote: Record<Lang, string>;
  adaptationNote: Record<Lang, string>;
  matrix: number[][];
}

export interface Product {
  id: string;
  handle: string;
  category: 'bracelet' | 'bag' | 'watch';
  categoryLabel: Record<Lang, string>;
  name: Record<Lang, string>;
  patternId: PatternId;
  priceNok: number;
  widthLabel: string;
  sizes: string[];
  defaultSize: string;
  colorways: ColorwayId[];
  colorwayCaptions: Partial<Record<ColorwayId, Record<Lang, string>>>;
  lifestyleImage: string;
  imagesByColorway: Partial<Record<ColorwayId, string>>;
  detailImagesByColorway: Partial<Record<ColorwayId, string>>;
  shortDesc: Record<Lang, string>;
  materialsDetail: Record<Lang, string>;
  careDetail: Record<Lang, string>;
  originDesign: Record<Lang, string>;
  originWeave: Record<Lang, string>;
  artisanNote: Record<Lang, string>;
}

export const COLORWAYS: Record<ColorwayId, Colorway> = {
  'natur-rod': {
    id: 'natur-rod',
    name: { no: 'Natur & Rødbrun', en: 'Natural & Madder Brown', zh: '原色羊毛与暖棕红' },
    warpHex: '#F3ECE0',
    patternHex: '#8C3B2E',
    borderHex: '#1D1D1F',
    weftHex: '#DFD4C1',
    macroImage: REAL_IMAGES.macroWoolRed,
  },
  'natur-skog': {
    id: 'natur-skog',
    name: { no: 'Natur & Skoggrønn', en: 'Natural & Forest Green', zh: '原色羊毛与冷杉绿' },
    warpHex: '#F3ECE0',
    patternHex: '#2B4235',
    borderHex: '#8C3B2E',
    weftHex: '#DDD2BE',
    macroImage: REAL_IMAGES.macroWoolForest,
  },
  'kull-ull': {
    id: 'kull-ull',
    name: { no: 'Kull & Råull', en: 'Charcoal & Raw Wool', zh: '炭黑与原色绵羊毛' },
    warpHex: '#E5DAC7',
    patternHex: '#1D1D1F',
    borderHex: '#8C3B2E',
    weftHex: '#C9B49A',
    macroImage: REAL_IMAGES.studioWatchCharcoal,
  },
};

export const PATTERNS: Record<PatternId, PatternSpec> = {
  typleband: {
    id: 'typleband',
    name: 'Typleband',
    region: { no: 'Setesdal · Agder', en: 'Setesdal · Agder', zh: '塞特斯达尔 · 阿格德尔' },
    technique: {
      no: 'Plukkbånd på grindvev i ull',
      en: 'Wool pick-up band on rigid heddle',
      zh: '挪威传统织框挑花 (Grindvev)',
    },
    materials: {
      no: '100 % norsk ull · Bomullskjerne',
      en: '100% soft Nordic wool · Cotton warp core',
      zh: '100% 挪威绵羊毛 · 高强棉质芯线',
    },
    widthMm: 20,
    warpCount: 15,
    source: 'Store norske leksikon / Norges Husflidslag',
    originNote: {
      no: 'Dokumentert båndtradisjon fra Setesdal, brukt i bunadsbelter og hverdagsbånd gjennom generasjoner.',
      en: 'Documented narrow-band tradition from Setesdal, woven in soft spun wool with rhythmic diamond geometry.',
      zh: '源自塞特斯达尔百年民族服饰与日常织带档案，以蓬松柔软的挪威羊毛呈现对称菱形几何。',
    },
    adaptationNote: {
      no: 'Skalert til moderne bredder med myk ullfølelse mot håndleddet og børstet 316L-stål.',
      en: 'Tailored to modern widths with a soft wool feel against the wrist and brushed 316L steel hardware.',
      zh: '依据原版挑花经纬比例缩放为现代配饰尺寸，内侧保留羊毛亲肤触感，搭配 316L 精钢扣件。',
    },
    matrix: [
      [2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 2],
      [2, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 2],
      [2, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2],
      [2, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2],
      [2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 2],
      [2, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 2],
      [2, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 2],
      [2, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2],
    ],
  },
  kross: {
    id: 'kross',
    name: 'Kross',
    region: { no: 'Indre Agder', en: 'Inland Agder', zh: '阿格德尔内陆' },
    technique: {
      no: 'Tett ullvev med plukkmønster',
      en: 'Dense wool weave with pick-up motif',
      zh: '高密度羊毛挑花编织 (Plukkbånd)',
    },
    materials: {
      no: 'Tvinnet norsk ullgarn · Forsterket kjerne',
      en: 'Spun Norwegian wool yarn · Reinforced core',
      zh: '加捻挪威纯羊毛纱线 · 加固织芯',
    },
    widthMm: 25,
    warpCount: 15,
    source: 'Agder tekstilarkiv · Husflidsregister',
    originNote: {
      no: 'Klassisk kors- og stjernemotiv kjent fra tradisjonelle bæreband i indre Agder.',
      en: 'A classic stepped cross-and-star motif recorded on historic carrying bands across inland Agder.',
      zh: '源自阿格德尔内陆档案馆的八角十字星纹样，历史上多用于节日佩带与承重织带。',
    },
    adaptationNote: {
      no: 'Vevd i 25 mm bredde med myk ulloverflate, vegetabilsk garvet lær og massiv messing.',
      en: 'Woven at 25 mm width with dense wool texture, cognac vegetable-tanned leather tabs, and solid brass.',
      zh: '25 mm 加宽羊毛织面结合植鞣牛皮与实心黄铜旋转扣件，兼顾柔和触感与高承重强度。',
    },
    matrix: [
      [2, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2],
      [2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 2],
      [2, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2],
      [2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 2],
      [2, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 2],
    ],
  },
  bolge: {
    id: 'bolge',
    name: 'Bølge',
    region: { no: 'Arendal & Kyst-Agder', en: 'Arendal & Coastal Agder', zh: '阿伦达尔 · 海岸纹样' },
    technique: {
      no: 'Kontinuerlig bølgevev i ull',
      en: 'Continuous wave pick-up in spun wool',
      zh: '挪威羊毛连续波浪纹编织',
    },
    materials: {
      no: 'Norsk ull · Forsterket bomullskjerne',
      en: 'Nordic spun wool · Reinforced cotton warp',
      zh: '挪威绵羊毛纱线 · 棉质经线芯',
    },
    widthMm: 20,
    warpCount: 15,
    source: 'Aust-Agder kulturhistoriske samlinger',
    originNote: {
      no: 'En rytmisk bølgeform hentet fra kystnære tekstilbånd i Arendalsområdet.',
      en: 'A rhythmic wave cadence drawn from historic coastal edging bands around Arendal.',
      zh: '取自阿伦达尔海岸历史服饰滚边，呈现出如同峡湾潮汐起伏的连续几何韵律。',
    },
    adaptationNote: {
      no: 'Vevd i myk ull som følger håndleddets form, med børstet 316L-stålspenne.',
      en: 'Woven in soft wool yarn that drapes smoothly around the wrist with brushed 316L steel hardware.',
      zh: '织面温软服帖，随腕部自然弯曲，搭配 316L 精钢快拆扣具。',
    },
    matrix: [
      [2, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 2],
      [2, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 2],
      [2, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 2],
      [2, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 2],
      [2, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 2],
      [2, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 2],
      [2, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 2],
      [2, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 2],
      [2, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 2],
      [2, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 2],
      [2, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 2],
      [2, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 2],
      [2, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 2],
    ],
  },
};

export const PRODUCTS: Product[] = [
  {
    id: 'agder-watch-typleband',
    handle: 'agder-klokkeremme-typleband',
    category: 'watch',
    categoryLabel: { no: 'Klokkeremme · 20 mm', en: 'Watch Strap · 20 mm', zh: '腕表表带 · 20 mm' },
    name: {
      no: 'Agder Klokkeremme — Typleband',
      en: 'Agder Watch Strap — Typleband',
      zh: 'Agder 编织表带 — Typleband',
    },
    patternId: 'typleband',
    priceNok: 699,
    widthLabel: '20 mm',
    sizes: ['20 mm (16–20 cm)', '22 mm (16–20 cm)'],
    defaultSize: '20 mm (16–20 cm)',
    colorways: ['natur-rod', 'natur-skog', 'kull-ull'],
    colorwayCaptions: {
      'natur-rod': {
        no: 'Natur & Rødbrun · Peisvarme',
        en: 'Madder Brown · Cabin Hearth',
        zh: '暖棕红 · 壁炉火光实景',
      },
      'natur-skog': {
        no: 'Natur & Skoggrønn · Kysteng',
        en: 'Forest Green · Coastal Meadow',
        zh: '冷杉绿 · 绿色草原实景',
      },
      'kull-ull': {
        no: 'Kull & Råull · Skiferfjord',
        en: 'Charcoal & Raw · Slate Fjord',
        zh: '炭黑原毛 · 峡湾礁石实景',
      },
    },
    lifestyleImage: REAL_IMAGES.wristTyplebandFireside,
    imagesByColorway: {
      'natur-rod': REAL_IMAGES.wristTyplebandFireside,
      'natur-skog': REAL_IMAGES.wristTyplebandMeadow,
      'kull-ull': REAL_IMAGES.wristTyplebandFjordstone,
    },
    detailImagesByColorway: {
      'natur-rod': REAL_IMAGES.studioWatchRed,
      'natur-skog': REAL_IMAGES.studioWatchForest,
      'kull-ull': REAL_IMAGES.studioWatchCharcoal,
    },
    shortDesc: {
      no: 'Myk norsk ullvev med klassisk Setesdal-geometri og børstet 316L-stålspenne.',
      en: 'Soft Norwegian wool weave featuring Setesdal diamond geometry and brushed 316L steel hardware.',
      zh: '蓬松挪威羊毛织面搭配塞特斯达尔菱形纹样与 316L 精钢表扣，三种独立配色实景。',
    },
    materialsDetail: {
      no: '100 % myk norsk ullvev med forsterket bomullskjerne, 316L børstet stål med quick-release.',
      en: '100% soft Norwegian wool weave with cotton core, quick-release 316L brushed steel spring bars.',
      zh: '100% 挪威羊毛织面搭配高强棉芯，配备 316L 精钢快拆生耳与拉丝表扣。',
    },
    careDetail: {
      no: 'Børstes skånsomt eller tørkes av med lett fuktig klut.',
      en: 'Brush gently or wipe with a damp cloth. Dry flat.',
      zh: '建议使用软毛刷轻刷或微湿布擦拭，平铺阴干。',
    },
    originDesign: { no: 'Designet i Arendal, Norge', en: 'Designed in Arendal, Norway', zh: '设计于挪威阿伦达尔' },
    originWeave: {
      no: 'Vevd i små serier i Agder',
      en: 'Small-batch woven in Agder',
      zh: '阿格德尔小批量协作织造',
    },
    artisanNote: {
      no: '«Hvert sekund under viseren hviler på myk ull og generasjoners geometri.»',
      en: '"Every passing hour rests against soft Nordic wool and generations of geometry."',
      zh: '“指针流转的每一秒，都贴合着柔软羊毛与跨越世代的几何温度。”',
    },
  },
  {
    id: 'agder-watch-bolge',
    handle: 'agder-klokkeremme-bolge',
    category: 'watch',
    categoryLabel: { no: 'Klokkeremme · 20 mm', en: 'Watch Strap · 20 mm', zh: '波浪纹表带 · 20 mm' },
    name: {
      no: 'Agder Klokkeremme — Bølge',
      en: 'Agder Watch Strap — Bølge',
      zh: 'Agder 编织表带 — 峡湾波浪',
    },
    patternId: 'bolge',
    priceNok: 699,
    widthLabel: '20 mm',
    sizes: ['20 mm (16–20 cm)', '22 mm (16–20 cm)'],
    defaultSize: '20 mm (16–20 cm)',
    colorways: ['kull-ull', 'natur-rod'],
    colorwayCaptions: {
      'kull-ull': {
        no: 'Kull & Råull · Vestlandsfjord',
        en: 'Charcoal & Raw · Norwegian Fjord',
        zh: '炭黑原毛 · 峡湾冷调实景',
      },
      'natur-rod': {
        no: 'Natur & Rødbrun · Høstlys',
        en: 'Madder Brown · Autumn Highland',
        zh: '暖棕红 · 秋日山林实景',
      },
    },
    lifestyleImage: REAL_IMAGES.wristBolgeFjord,
    imagesByColorway: {
      'kull-ull': REAL_IMAGES.wristBolgeFjord,
      'natur-rod': REAL_IMAGES.wristBolgeBrown,
    },
    detailImagesByColorway: {
      'kull-ull': REAL_IMAGES.studioWatchCharcoal,
      'natur-rod': REAL_IMAGES.macroWoolRed,
    },
    shortDesc: {
      no: 'Kystinspirert bølgemønster i myk ull for minimalistiske mekaniske og smarte ur.',
      en: 'Coastal wave motif woven in soft spun wool tailored for minimalist watches.',
      zh: '以原色绵羊毛交织阿伦达尔海岸连续波浪纹，质地温暖柔韧，适配极简表盘。',
    },
    materialsDetail: {
      no: 'Norsk ullgarn, forsterket vevkjerne, spenne i børstet 316L-stål. Bredde 20 mm.',
      en: 'Norwegian wool yarn, reinforced core, brushed 316L steel buckle. Width 20 mm.',
      zh: '挪威绵羊毛纱线、加捻芯线与 316L 精钢针扣，宽度 20 mm。',
    },
    careDetail: {
      no: 'Børstes lett tørr. Tåler kjølig og fuktig nordisk klima.',
      en: 'Brush clean when dry. Built for cool Nordic climates.',
      zh: '日常干燥轻刷护理，天生适应北欧湿冷气候。',
    },
    originDesign: { no: 'Designet i Arendal, Norge', en: 'Designed in Arendal, Norway', zh: '设计于挪威阿伦达尔' },
    originWeave: {
      no: 'Prototypet i Agder · Spesialvev',
      en: 'Prototyped in Agder · Specialty narrow loom',
      zh: '阿格德尔打样 · 窄幅织机专织',
    },
    artisanNote: {
      no: '«Kystens linjer oversatt til myk ull og fast renning.»',
      en: '"Coastal horizon lines translated into soft wool and steady warp."',
      zh: '“将挪威海岸的波浪线，织入温软羊毛的经纬之间。”',
    },
  },
  {
    id: 'agder-bracelet-typleband',
    handle: 'agder-armband-agder',
    category: 'bracelet',
    categoryLabel: { no: 'Armbånd · 9 mm', en: 'Woven Bracelet · 9 mm', zh: '编织手链 · 9 mm' },
    name: {
      no: 'Agder Armbånd — Typleband',
      en: 'Agder Woven Bracelet — 9 mm',
      zh: 'Agder 编织手链 — 9 mm',
    },
    patternId: 'typleband',
    priceNok: 399,
    widthLabel: '9 mm',
    sizes: ['S/M (16–18 cm)', 'M/L (18–20 cm)'],
    defaultSize: 'S/M (16–18 cm)',
    colorways: ['natur-skog', 'natur-rod'],
    colorwayCaptions: {
      'natur-skog': {
        no: 'Natur & Skoggrønn · Fjordkyst',
        en: 'Forest Green · Fjord Coast',
        zh: '冷杉绿 · 峡湾海岸实景',
      },
      'natur-rod': {
        no: 'Natur & Rødbrun · Fjellhytte',
        en: 'Madder Brown · Timber Cabin',
        zh: '暖棕红 · 山间木屋实景',
      },
    },
    lifestyleImage: REAL_IMAGES.wristBraceletFjord,
    imagesByColorway: {
      'natur-skog': REAL_IMAGES.wristBraceletFjord,
      'natur-rod': REAL_IMAGES.wristBraceletBrown,
    },
    detailImagesByColorway: {
      'natur-skog': REAL_IMAGES.macroWoolForest,
      'natur-rod': REAL_IMAGES.macroWoolRed,
    },
    shortDesc: {
      no: '9 mm smalt hverdagsarmbånd i mykt ullgarn med minimalistisk magnetisk stållås.',
      en: 'Slender 9 mm everyday bracelet in soft spun wool with a brushed stainless steel clasp.',
      zh: '9 mm 纤细窄幅羊毛编织手链，配以极简拉丝钢扣，提供冷杉绿与暖棕红两种羊毛配色。',
    },
    materialsDetail: {
      no: 'Mykt norsk ullgarn, slitesterk kjerne, børstet rustfri stållås. Bredde 9 mm.',
      en: 'Soft Norwegian wool yarn, durable core, brushed stainless clasp. Width 9 mm.',
      zh: '挪威纺毛纱线、耐磨芯线与 316L 精钢卡扣，宽度 9 mm。',
    },
    careDetail: {
      no: 'Håndvask 30 °C med mild ullsåpe. Lufttørkes flatt.',
      en: 'Hand wash at 30 °C with mild wool soap. Dry flat.',
      zh: '30 °C 温和羊毛手洗，平铺阴干。',
    },
    originDesign: { no: 'Designet i Arendal, Norge', en: 'Designed in Arendal, Norway', zh: '设计于挪威阿伦达尔' },
    originWeave: {
      no: 'Vevd i samarbeid med vevere i Agder',
      en: 'Woven with partner weavers in Agder',
      zh: '阿格德尔当地织匠协作织造',
    },
    artisanNote: {
      no: '«Vi arver ikke bare et mønster. Vi arver måten det ble laget på.»',
      en: '"We do not merely inherit a pattern. We inherit the patience with which it was made."',
      zh: '“我们传承的不仅是纹样，更是织就它的那份耐心。”',
    },
  },
  {
    id: 'agder-bag-kross',
    handle: 'agder-veskerem-kross',
    category: 'bag',
    categoryLabel: { no: 'Veskerem · 25 mm', en: 'Carry Strap · 25 mm', zh: '随身包带 · 25 mm' },
    name: {
      no: 'Agder Veskerem — Kross',
      en: 'Agder Carry Strap — Kross',
      zh: 'Agder 随身包带 — Kross 十字星',
    },
    patternId: 'kross',
    priceNok: 449,
    widthLabel: '25 mm',
    sizes: ['Håndtak (38 cm)', 'Skulderrem (105 cm)'],
    defaultSize: 'Skulderrem (105 cm)',
    colorways: ['natur-skog', 'natur-rod'],
    colorwayCaptions: {
      'natur-skog': {
        no: 'Natur & Skoggrønn · Ull & lær',
        en: 'Forest Green · Studio Bench',
        zh: '冷杉绿 · 橡木棚拍实景',
      },
      'natur-rod': {
        no: 'Natur & Rødbrun · Ull & lær',
        en: 'Madder Brown · Studio Bench',
        zh: '暖棕红 · 橡木棚拍实景',
      },
    },
    lifestyleImage: REAL_IMAGES.bagKrossForest,
    imagesByColorway: {
      'natur-skog': REAL_IMAGES.bagKrossForest,
      'natur-rod': REAL_IMAGES.bagKrossBrown,
    },
    detailImagesByColorway: {
      'natur-skog': REAL_IMAGES.macroWoolForest,
      'natur-rod': REAL_IMAGES.macroWoolRed,
    },
    shortDesc: {
      no: '25 mm avtakbar skulder- og veskerem i ullvev med vegetabilsk garvet lær og messingkarabiner.',
      en: '25 mm detachable wool-woven bag strap finished with cognac vegetable-tanned leather tabs and solid brass clips.',
      zh: '25 mm 可拆卸羊毛编织包带，两端采用植鞣牛皮包边与实心黄铜旋转挂钩，可适配各类通勤包与托特包。',
    },
    materialsDetail: {
      no: 'Tettvevd norsk ull, forsterket bakside, vegetabilsk garvet lær og messinglås. Bredde 25 mm.',
      en: 'Dense Norwegian wool weave, reinforced core, vegetable-tanned leather tabs, solid brass swivel snaps. Width 25 mm.',
      zh: '高密挪威羊毛织面、加固底衬、植鞣革连接片与黄铜挂钩，宽度 25 mm。',
    },
    careDetail: {
      no: 'Børstes tørr. Lær kan pleies med nøytralt lærfett.',
      en: 'Brush dry. Condition leather lightly as needed.',
      zh: '织带部分干刷清洁，皮革部分可定期涂抹无色护理油。',
    },
    originDesign: { no: 'Designet i Arendal, Norge', en: 'Designed in Arendal, Norway', zh: '设计于挪威阿伦达尔' },
    originWeave: {
      no: 'Vevd i Agder · Montering i Norge',
      en: 'Woven in Agder · Assembled in Norway',
      zh: '阿格德尔织造 · 挪威组装',
    },
    artisanNote: {
      no: '«Bygget for å tåle både hverdagsreiser og generasjoner.»',
      en: '"Built to endure both daily commutes and decades of patina."',
      zh: '“既能胜任日常通勤，也能在岁月里沉淀温润质感。”',
    },
  },
];

export const BRAND_STORY_CHAPTERS = [
  {
    id: 'origins',
    era: { no: '1700–1900 · AGDER & SETESDAL', en: '1700–1900 · AGDER & SETESDAL', zh: '1700–1900 · 阿格德尔与塞特斯达尔' },
    keyword: { no: 'Opprinnelsen', en: 'The Origin', zh: '织带的地域源头' },
    headline: {
      no: 'Båndveving har alltid tilhørt hverdagen i Agder.',
      en: 'Narrow-band weaving has always belonged to everyday southern Norway.',
      zh: '在挪威南部，窄幅织带本就是日常衣着的一部分。',
    },
    body: {
      no: 'Før båndene ble lagt i bunadsskapet, bandt vevde bånd sammen forklær, strømper og bærevesker i Setesdal. ARVVEV henter utelukkende dokumenterte mønstre fra norske tekstilarkiver — aldri oppdiktede «viking»-myter.',
      en: 'Long before folk dress stayed in chests, woven bands tied belts, stockings, and satchels across Setesdal and coastal Agder. ARVVEV builds exclusively from verifiable regional archives—never invented "Viking" tropes.',
      zh: '在传统服饰被收入衣柜之前，塞特斯达尔与阿格德尔的人们便用窄幅织带（Båndveving）束腰、绑扎行囊与装饰日常衣物。ARVVEV 严格取材自挪威民俗档案馆文献，绝不虚构所谓“维京”传说。',
    },
    sourceRef: 'Norges Husflidslag · Aust-Agder Arkiv',
    image: REAL_IMAGES.heritageLoomCraft,
  },
  {
    id: 'name',
    era: { no: 'ARV + VEV = ARVVEV', en: 'ARV + VEV = ARVVEV', zh: 'ARV 传承 + VEV 织造' },
    keyword: { no: 'Navnet', en: 'Why ARVVEV', zh: '为何将传统重织于今日' },
    headline: {
      no: 'Arv er det vi har fått. Vev er det vi gjør med det.',
      en: 'Heritage is what we receive. Weaving is what we do with it.',
      zh: '「传承」是我们收到的礼物；「织造」是我们给当下的回应。',
    },
    body: {
      no: 'Tradisjon dør når den bare vises bak glass. Grunnlagt i Arendal oversetter ARVVEV historiske proporsjoner til presise 9 mm, 20 mm og 25 mm bredder for moderne urkasser og vesker — uten å kreve eierskap over folkekunsten.',
      en: 'Tradition fades when sealed behind museum glass. Founded in Arendal, ARVVEV scales documented historical proportions into precise 9 mm, 20 mm, and 25 mm widths for watches and daily bags—always citing regional provenance.',
      zh: '若只留在博物馆玻璃柜里，手艺终将失去温度。创立于阿伦达尔的 ARVVEV，在不改变原始几何结构、不独占地域纹样的前提下，将历史比例精准重构为适配现代腕表与包袋的 9 / 20 / 25 mm 日常织物。',
    },
    sourceRef: 'Arendal Design Studio · Agder Collection',
    image: REAL_IMAGES.studioWatchRed,
  },
  {
    id: 'material',
    era: { no: 'GRINDVEV & NORSK ULL', en: 'RIGID HEDDLE & NORDIC WOOL', zh: '织框挑花与挪威纯羊毛' },
    keyword: { no: 'Materialet', en: 'Wool & Technique', zh: '柔软羊毛与挑花经纬' },
    headline: {
      no: 'Myk, luftig ullfølelse — ikke stive suvenirbånd.',
      en: 'Soft, tactile Nordic wool — never stiff tourist cloth.',
      zh: '蓬松柔软的挪威绵羊毛，告别旅游纪念品的僵硬感。',
    },
    body: {
      no: 'Ved å kombinere en slitesterk bomullskjerne med fyldig norsk ull på grindvev (plukkbånd), får remmen både varme mot huden og styrke gjennom år med daglig bruk.',
      en: 'By pairing a high-tensile cotton warp core with plush Norwegian wool yarn using traditional pick-up weaving (plukkbånd), every band feels soft against the skin while resisting daily wear.',
      zh: '通过在结实的棉质经线芯上运用传统织框挑花（Plukkbånd），令饱满的挪威绵羊毛浮织在表面——既保有贴近肌肤的温和绒感，又兼具多年佩戴的抗拉强度。',
    },
    sourceRef: '100% Spun Wool · Cotton Core',
    image: REAL_IMAGES.macroWoolRed,
  },
  {
    id: 'everyday',
    era: { no: 'FRA HYTTA TIL HVERDAGEN', en: 'BUILT TO BE WORN', zh: '从木屋壁炉到海岸日常' },
    keyword: { no: 'Hverdagen', en: 'Living Heritage', zh: '戴在腕间的活态文化' },
    headline: {
      no: 'Skapt for norsk vær, peiskos og hverdagsliv.',
      en: 'Engineered for Nordic weather, cabin light, and daily wear.',
      zh: '适配316L精钢与植鞣皮，陪伴真实日常的每一天。',
    },
    body: {
      no: 'Med verktøyfrie quick-release stifter i 316L-stål, vegetabilsk garvet lær og solide messingkroker skifter du enkelt uttrykk på sekunder — fra klokkerem på hytta til veskerem i byen.',
      en: 'Equipped with tool-free 316L steel quick-release spring bars, cognac vegetable-tanned leather tabs, and solid brass clasps, each piece integrates seamlessly into modern wardrobes.',
      zh: '标配免工具 316L 精钢快拆生耳与实心黄铜扣件，让你几秒即可装上常用的机械表、智能表或随身托特包——真正把挪威手工美学带进每天的生活。',
    },
    sourceRef: '316L Steel · Vegetable-Tanned Leather',
    image: REAL_IMAGES.wristTyplebandMeadow,
  },
];

export const PROVENANCE_MATRIX = [
  {
    product: { no: 'Klokkeremme — Typleband', en: 'Watch Strap — Typleband', zh: '羊毛表带 — Typleband' },
    design: { no: 'Arendal, Norge', en: 'Arendal, Norway', zh: '挪威 · 阿伦达尔' },
    weave: { no: 'Agder / Pilotvev', en: 'Agder / Pilot Loom', zh: '阿格德尔试点工坊' },
    assembly: { no: 'Norge', en: 'Norway', zh: '挪威手工组装' },
    materials: { no: 'Norsk ull & 316L Stål', en: 'Nordic Wool & 316L Steel', zh: '挪威羊毛与 316L 精钢' },
  },
  {
    product: { no: 'Klokkeremme — Bølge', en: 'Watch Strap — Bølge', zh: '波浪表带 — Bølge' },
    design: { no: 'Arendal, Norge', en: 'Arendal, Norway', zh: '挪威 · 阿伦达尔' },
    weave: { no: 'Spesialvev (NO / EU)', en: 'Specialty Loom (NO / EU)', zh: '挪威/欧洲专织工坊' },
    assembly: { no: 'Norge', en: 'Norway', zh: '挪威手工组装' },
    materials: { no: 'Norsk ull & 316L Stål', en: 'Nordic Wool & 316L Steel', zh: '挪威羊毛与 316L 精钢' },
  },
  {
    product: { no: 'Armbånd — Typleband', en: 'Woven Bracelet — 9 mm', zh: '9 mm 手链 — Typleband' },
    design: { no: 'Arendal, Norge', en: 'Arendal, Norway', zh: '挪威 · 阿伦达尔' },
    weave: { no: 'Agder / Båndveveri', en: 'Agder / Narrow Loom', zh: '阿格德尔窄幅织坊' },
    assembly: { no: 'Norge', en: 'Norway', zh: '挪威手工组装' },
    materials: { no: 'Norsk ull & Stål', en: 'Nordic Wool & Steel', zh: '挪威羊毛与精钢' },
  },
  {
    product: { no: 'Veskerem — Kross', en: 'Carry Strap — Kross', zh: '25 mm 包带 — Kross' },
    design: { no: 'Arendal, Norge', en: 'Arendal, Norway', zh: '挪威 · 阿伦达尔' },
    weave: { no: 'Agder / Båndveveri', en: 'Agder / Narrow Loom', zh: '阿格德尔窄幅织坊' },
    assembly: { no: 'Norge', en: 'Norway', zh: '挪威手工组装' },
    materials: { no: 'Ull, Lær & Messing', en: 'Wool, Leather & Brass', zh: '羊毛、植鞣革与黄铜' },
  },
];

export const BRAND_VALUES = [
  {
    key: 'respect',
    title: { no: 'Kulturell respekt', en: 'Cultural Respect', zh: '文化敬意与署名' },
    summary: {
      no: 'Vi navngir kilden, ikke bare mønsteret. Tradisjonelle mønstre tilhører stedet de kommer fra.',
      en: 'We name the archive source, never claiming regional folk patterns as private corporate property.',
      zh: '明确标注每件织纹的历史出处与地区档案，不将地域传统纹样占为品牌私有商标。',
    },
  },
  {
    key: 'living',
    title: { no: 'Levende arv', en: 'Living Heritage', zh: '活态日常传承' },
    summary: {
      no: 'Arv overlever når den brukes. Vi flytter båndveving fra bunadsskapet til håndleddet.',
      en: 'Craft endures through daily wear — moving historic band weaving onto your wrist and daily bag.',
      zh: '传统只有在日常佩戴中才能延续生命。我们把民族织带从展柜带回腕间与随身包袋。',
    },
  },
  {
    key: 'craft',
    title: { no: 'Myk ull & presisjon', en: 'Wool & Precision', zh: '柔软羊毛与精密工艺' },
    summary: {
      no: 'Ingen stive suvenirer. Ekte myk ullfølelse kombinert med børstet 316L-stål og messing.',
      en: 'Zero stiff souvenirs. Soft tactile Nordic wool paired with precision 316L steel and solid brass.',
      zh: '摒弃廉价纪念品的僵硬触感，以蓬松温暖的挪威羊毛搭配 316L 精钢与实心黄铜。',
    },
  },
  {
    key: 'transparency',
    title: { no: 'Full sporbarhet', en: 'Radical Provenance', zh: '全链路透明溯源' },
    summary: {
      no: 'Vi skiller tydelig mellom norsk design, kulturinspirasjon og eksakt produksjonssted.',
      en: 'We explicitly separate Norwegian design, cultural inspiration, and exact production site per SKU.',
      zh: '每款单品均清晰区分“挪威设计”、“文化出处”与“实际织造地点”，绝不模糊表述。',
    },
  },
];

export const FAQ_ITEMS = [
  {
    q: {
      no: 'Hvor kommer mønstrene fra?',
      en: 'Where do the patterns originate?',
      zh: '这些织带纹样来自哪里？',
    },
    a: {
      no: 'Første kolleksjon bygger på dokumenterte mønstre fra Agder og Setesdal (Typleband, Kross og Bølge). Kilden oppgis alltid på produktet.',
      en: 'Our debut collection is rooted in documented patterns from Agder and Setesdal (Typleband, Kross, and Bølge), with archive sources cited on every piece.',
      zh: '首发系列均源自挪威南部阿格德尔及塞特斯达尔的档案馆记录纹样（Typleband、Kross、Bølge），每款产品都附有出处说明卡片。',
    },
  },
  {
    q: {
      no: 'Passer klokkeremmene til både mekaniske ur og smartklokker?',
      en: 'Do the watch straps fit mechanical and smartwatches?',
      zh: '织带表带适配传统腕表和智能手表吗？',
    },
    a: {
      no: 'Ja. Alle våre 20 mm og 22 mm remmer leveres med quick-release fjærstifter som passer standard urkasser og tilhørende adaptere.',
      en: 'Yes. All 20 mm and 22 mm straps include tool-free quick-release spring bars compatible with standard watch lugs and smartwatch adapters.',
      zh: '支持。所有 20 mm 与 22 mm 表带均标配免工具快拆生耳，可直接适配主流机械表与智能手表转接表耳。',
    },
  },
  {
    q: {
      no: 'Hvor lang er leveringstiden og hvordan fungerer retur?',
      en: 'What are shipping times and returns?',
      zh: '发货时效与退换货政策如何？',
    },
    a: {
      no: 'Lagerførte varer sendes fra Arendal innen 2–5 virkedager. Fri frakt i Norge over kr 750,– og alltid 14 dagers angrerett.',
      en: 'In-stock pieces dispatch from Arendal within 2–5 business days. Free shipping in Norway over NOK 750 and 14-day returns.',
      zh: '现货于 2–5 个工作日内从阿伦达尔发出，挪威境内满 750 NOK 免运费，并享 14 天无理由退货保障。',
    },
  },
  {
    q: {
      no: 'Selger dere til museumsbutikker og designforhandlere?',
      en: 'Do you work with museum shops and stockists?',
      zh: '是否支持博物馆商店或买手店合作？',
    },
    a: {
      no: 'Ja, vi samarbeider med utvalgte museumsbutikker og designutsalg. Bruk kontaktskjemaet for kommisjon eller engros.',
      en: 'Yes, we partner with curated museum shops and design boutiques. Use the contact form for wholesale or consignment inquiries.',
      zh: '支持。我们面向博物馆商店、手工艺买手店及设计集合店开放寄售与批发合作，可通过联系表单咨询。',
    },
  },
];

export const UI_COPY = {
  announcement: {
    no: 'Agder-kolleksjonen · 2027 — Fri frakt i Norge over kr 750,–',
    en: 'The Agder Collection · 2027 — Complimentary shipping in Norway over NOK 750',
    zh: 'Agder 首发系列 · 2027 — 挪威境内满 kr 750 免运费',
  },
  nav: {
    story: { no: 'Historie', en: 'Story', zh: '品牌故事' },
    craft: { no: 'Vevteknikk', en: 'Craft & Loom', zh: '织造原理' },
    collection: { no: 'Kolleksjon', en: 'Collection', zh: '首发产品' },
    provenance: { no: 'Sporbarhet', en: 'Provenance', zh: '溯源透明' },
    bag: { no: 'Kurv', en: 'Bag', zh: '购物袋' },
  },
  hero: {
    eyebrow: { no: 'NORSK BÅNDVEV · ARENDAL', en: 'NORWEGIAN BAND WEAVING · ARENDAL', zh: '挪威传统窄幅织造 · 阿伦达尔' },
    h1: {
      no: 'Tradisjon, vevd inn i hverdagen.',
      en: 'Tradition, woven into everyday life.',
      zh: '把挪威传统织进日常腕间。',
    },
    sub: {
      no: 'Dokumenterte tekstilmønstre fra Agder i myk norsk ull — formgitt for dagens klokker, håndledd og vesker.',
      en: 'Documented regional patterns from Agder woven in soft Nordic wool — tailored for watches, wrists, and everyday carry.',
      zh: '源自阿格德尔档案馆的百年民族纹样，以柔软挪威羊毛融入极简表带、手链与随身包带。',
    },
    ctaPrimary: { no: 'Utforsk kolleksjonen', en: 'Explore collection', zh: '探索首发产品' },
    ctaSecondary: { no: 'Les historien', en: 'Read the story', zh: '了解品牌故事' },
  },
  storySection: {
    eyebrow: { no: 'VÅR HISTORIE & KULTURARV', en: 'HERITAGE & BRAND STORY', zh: '品牌故事与历史脉络' },
    title: {
      no: 'Fra folkedrakt til hverdagsbruk.',
      en: 'From regional archives to daily wear.',
      zh: '从博物馆档案走进今天的日常。',
    },
    desc: {
      no: 'En sammenhengende fortelling om hvordan hundreårig båndvevtradisjon i Agder lever videre uten å bli en suvenir.',
      en: 'How centuries of southern Norwegian band weaving move forward intact—respecting source archives without turning culture into clichés.',
      zh: '完整追溯挪威南部窄幅织造的历史源头、品牌初心、羊毛质感与现代重构逻辑。',
    },
  },
  craftLoom: {
    eyebrow: { no: 'SLIK VEVES MØNSTERET', en: 'HOW PICK-UP WEAVING WORKS', zh: '传统 GRINDVEV 织框原理' },
    title: {
      no: 'Grindvev og plukkmønster, tråd for tråd.',
      en: 'Rigid heddle & pick-up geometry, pick by pick.',
      zh: '15 根经线如何交织出百年几何纹样。',
    },
    desc: {
      no: 'Utforsk de tre arkivmønstrene våre i vevsimulatoren — se hvordan hvert skille skaper romber, kors og bølger i ullen.',
      en: 'Step through the shuttle passes for Typleband, Kross, and Bølge to see how wool floats form regional motifs.',
      zh: '点击切换三款档案馆纹样并拖动织造进度，直观理解木梭如何在经线间挑花成形。',
    },
  },
  collection: {
    eyebrow: { no: 'AGDER-KOLLEKSJONEN', en: 'THE AGDER COLLECTION', zh: 'AGDER 首发产品' },
    title: {
      no: 'Fire deler. Ekte farger per modell.',
      en: 'Four debut pieces. True product colourways.',
      zh: '四款首发单品，每款独立实景呈现。',
    },
    sub: {
      no: 'Velg farge direkte på hvert produkt for å se den spesifikke modellen i sitt riktige miljø — eller åpne produktsiden for detaljer og mål.',
      en: 'Switch colourways directly on each card to view that exact silhouette and finish, or open the product view for full sizing and provenance.',
      zh: '直接呈现全部四个品类并清晰标注各自用途；点击任一色点，即可预览该款单品对应的真实配色实景，点击产品可进入子级配置详情。',
    },
    viewDetails: { no: 'Velg størrelse & se mer', en: 'Details & sizing', zh: '查看详情与规格' },
    quickAdd: { no: 'Legg i kurv', en: 'Add', zh: '加入' },
  },
  provenance: {
    eyebrow: { no: 'ÅPENHET & ANSVAR', en: 'PROVENANCE & RESPONSIBILITY', zh: '工艺与透明溯源' },
    title: {
      no: 'Hvor hvert ledd blir til.',
      en: 'Traceable at every step.',
      zh: '每一步工序，皆可溯源。',
    },
    desc: {
      no: 'Tillit bygges med fakta. Her skiller vi tydelig mellom design, veving, montering og materialer.',
      en: 'Trust is earned through clarity. We transparently separate design, weaving, assembly, and materials.',
      zh: '信任源于坦诚。我们在每一款产品上明确标示设计地、织造地、组装地与真实材质。',
    },
  },
  newsletter: {
    eyebrow: { no: 'BREV FRA VEVSTOLEN', en: 'DISPATCH FROM THE LOOM', zh: '织机来信' },
    title: {
      no: 'Få varsel ved nye små opplag.',
      en: 'Early access to small-batch releases.',
      zh: '获取小批量新作与档案故事通知。',
    },
    sub: {
      no: 'Kun noen få ganger i året — mønsterstudier fra Agder og nye remmer.',
      en: 'Sent only a few times a year — Agder archive notes and upcoming strap editions.',
      zh: '一年仅寄出数封：分享阿格德尔纹样考据与新一期表带发售信息。',
    },
    placeholder: { no: 'din@epost.no', en: 'you@example.com', zh: '输入你的邮箱地址' },
    cta: { no: 'Meld meg på', en: 'Subscribe', zh: '订阅' },
    thanks: {
      no: 'Takk! Du står nå på listen for neste opplag.',
      en: 'Thank you — you are on the list for our next dispatch.',
      zh: '订阅成功，我们将在下一期小批量上线时通知你。',
    },
  },
};
