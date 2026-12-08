import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  ArrowRight,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BRAND_STORY_CHAPTERS,
  BRAND_VALUES,
  COLORWAYS,
  ColorwayId,
  Lang,
  PatternId,
  PRODUCTS,
  PROVENANCE_MATRIX,
  Product,
  REAL_IMAGES,
  UI_COPY,
} from './data/brandData';
import { InteractiveLoomStudio } from './components/InteractiveLoomStudio';
import { ProductVisual } from './components/ProductVisual';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { InfoModal, InfoModalType } from './components/InfoModal';

export default function App() {
  const [lang, setLang] = useState<Lang>('no');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero editorial showcase (Apple hover-reveal arrows)
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [hoverZone, setHoverZone] = useState<'left' | 'right' | null>(null);

  // Brand Story chapter active state
  const [activeStoryStep, setActiveStoryStep] = useState(0);

  // Grindvev Loom explainer state
  const [loomPattern, setLoomPattern] = useState<PatternId>('typleband');
  const [loomColorway, setLoomColorway] = useState<ColorwayId>('natur-rod');

  // Product card colorway states (strictly per-product, accurate image per colorway)
  const [cardColorways, setCardColorways] = useState<Record<string, ColorwayId>>({
    'agder-watch-typleband': 'natur-rod',
    'agder-watch-bolge': 'kull-ull',
    'agder-bracelet-typleband': 'natur-skog',
    'agder-bag-kross': 'natur-skog',
  });
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // Cart & Toast
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Info modals & Newsletter
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'no' ? 'nb' : lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroSlides = [
    {
      id: 'craft',
      image: REAL_IMAGES.heritageLoomCraft,
      label: {
        no: 'Grindvev · Arendal tekstilverksted',
        en: 'Grindvev · Narrow-Band Loom Craft',
        zh: 'Grindvev · 挪威传统木框挑花织造',
      },
      caption: {
        no: '15 renningstråder i bomull vevd med myk norsk ull',
        en: 'Fifteen warp threads interlaced with soft spun Nordic wool',
        zh: '15 根棉质经线与挪威绵羊毛交织 · 阿伦达尔工坊实景',
      },
      actionType: 'story' as const,
      ctaLabel: {
        no: 'Les hele historien',
        en: 'Read the story',
        zh: '阅读品牌起源',
      },
    },
    {
      id: 'watch',
      image: REAL_IMAGES.wristTyplebandFireside,
      label: {
        no: 'Agder Klokkeremme — Typleband',
        en: 'Agder Watch Strap — Typleband',
        zh: 'Agder 编织表带 — Typleband (20 mm)',
      },
      caption: {
        no: 'Setesdal-mønster i myk ull · 316L børstet stål',
        en: 'Setesdal diamond geometry in soft wool · Brushed 316L steel',
        zh: '塞特斯达尔经典菱形纹 · 暖棕红羊毛配 316L 精钢',
      },
      actionType: 'product' as const,
      product: PRODUCTS[0],
      ctaLabel: {
        no: 'Se produkt & farger',
        en: 'Configure strap',
        zh: '查看表带与配色',
      },
    },
    {
      id: 'carry',
      image: REAL_IMAGES.bagKrossForest,
      label: {
        no: 'Agder Veskerem — Kross (25 mm)',
        en: 'Agder Carry Strap — Kross (25 mm)',
        zh: 'Agder 随身包带 — Kross 十字星 (25 mm)',
      },
      caption: {
        no: 'Skoggrønn ullvev med vegetabilsk garvet lær og messing',
        en: 'Forest green wool weave with cognac leather tabs and solid brass',
        zh: '冷杉绿高密羊毛织带 · 植鞣牛皮包边配实心黄铜旋转扣',
      },
      actionType: 'product' as const,
      product: PRODUCTS[3],
      ctaLabel: {
        no: 'Se veskerem',
        en: 'Inspect carry strap',
        zh: '查看随身包带',
      },
    },
  ];

  const activeSlide = heroSlides[heroSlideIndex];

  const prevSlide = () => {
    setHeroSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const nextSlide = () => {
    setHeroSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    setHoverZone(relX < 0.5 ? 'left' : 'right');
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleAddToCart = ({
    product,
    colorwayId,
    size,
    quantity,
  }: {
    product: Product;
    colorwayId: ColorwayId;
    size: string;
    quantity: number;
  }) => {
    const key = `${product.id}__${colorwayId}__${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, product, colorwayId, size, quantity }];
    });
    showToast(
      lang === 'no'
        ? `Lagt i kurven: ${product.name.no}`
        : lang === 'en'
        ? `Added to bag: ${product.name.en}`
        : `已加入购物袋：${product.name.zh}`
    );
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentStory = BRAND_STORY_CHAPTERS[activeStoryStep];

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      {/* Slim Utility Bar (<= 32px) with NO / EN / 中文 switcher */}
      <div className="bg-[#F5F5F7] border-b border-black/5 text-[11px] text-[#6E6E73]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-8 flex items-center justify-between gap-4">
          <span className="truncate">{UI_COPY.announcement[lang]}</span>
          <div className="flex items-center gap-2 shrink-0">
            {(
              [
                { code: 'no', label: 'NO' },
                { code: 'en', label: 'EN' },
                { code: 'zh', label: '中文' },
              ] as const
            ).map((item, idx) => (
              <React.Fragment key={item.code}>
                {idx > 0 && <span className="opacity-35" aria-hidden="true">·</span>}
                <button
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`cursor-pointer transition-colors whitespace-nowrap ${
                    lang === item.code
                      ? 'text-[#1D1D1F] font-semibold'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Apple-Style Frosted Glass 3-Zone Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl border-black/8'
            : 'bg-white/95 backdrop-blur-md border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg sm:text-xl font-semibold tracking-[0.22em] text-[#1D1D1F] whitespace-nowrap shrink-0"
          >
            ARVVEV
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-[#424245]">
            <button
              type="button"
              onClick={() => scrollToSection('story')}
              className="hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_COPY.nav.story[lang]}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('craft')}
              className="hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_COPY.nav.craft[lang]}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('collection')}
              className="hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_COPY.nav.collection[lang]}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('provenance')}
              className="hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_COPY.nav.provenance[lang]}
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1D1D1F] hover:bg-[var(--forest)] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>
                {UI_COPY.nav.bag[lang]} ({totalBagCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[88px] z-30 bg-white/95 backdrop-blur-xl p-6 flex flex-col justify-between md:hidden border-t border-black/8">
          <nav className="flex flex-col gap-5 pt-4">
            {[
              { id: 'story', label: UI_COPY.nav.story[lang] },
              { id: 'craft', label: UI_COPY.nav.craft[lang] },
              { id: 'collection', label: UI_COPY.nav.collection[lang] },
              { id: 'provenance', label: UI_COPY.nav.provenance[lang] },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-left font-display text-3xl font-semibold text-[#1D1D1F] py-1 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-black/8 flex items-center justify-between text-sm">
            <span className="text-[#6E6E73]">Arendal · Agder</span>
            <div className="flex items-center gap-3">
              {(['no', 'en', 'zh'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={lang === code ? 'font-semibold text-[#1D1D1F]' : 'text-[#6E6E73]'}
                >
                  {code === 'no' ? 'Norsk' : code === 'en' ? 'English' : '中文'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <main id="top">
        {/* SECTION 1: Brand-Led Minimalist Hero + Apple Hover-Reveal Editorial Carousel */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6E6E73]">
              {UI_COPY.hero.eyebrow[lang]}
            </p>
            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-semibold tracking-[0.14em] text-[#1D1D1F]">
              ARVVEV
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-[#1D1D1F] tracking-tight">
              {UI_COPY.hero.h1[lang]}
            </p>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed max-w-xl mx-auto">
              {UI_COPY.hero.sub[lang]}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('collection')}
                className="h-11 px-7 rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {UI_COPY.hero.ctaPrimary[lang]}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('story')}
                className="inline-flex items-center gap-1.5 h-11 px-6 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Apple-Style Full-Width Photo Stage with Hover-Reveal Left/Right Arrows */}
          <div
            onPointerMove={handleHeroPointerMove}
            onPointerLeave={() => setHoverZone(null)}
            className="mt-12 sm:mt-14 relative rounded-3xl overflow-hidden bg-[#1D1D1F] aspect-[16/10] sm:aspect-[16/8.5] shadow-2xl border border-black/8 group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`${activeSlide.id}-${activeSlide.image}`}
                src={activeSlide.image}
                alt={activeSlide.label[lang]}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.4, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

            {/* Apple Hover-Reveal Left Arrow */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label={lang === 'zh' ? '上一张' : 'Previous'}
              className={`absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/25 hover:bg-white/90 text-white hover:text-[#1D1D1F] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                hoverZone === 'left'
                  ? 'opacity-100 scale-100'
                  : hoverZone === 'right'
                  ? 'sm:opacity-25 sm:scale-95 opacity-80'
                  : 'sm:opacity-0 sm:scale-95 opacity-80'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Apple Hover-Reveal Right Arrow */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label={lang === 'zh' ? '下一张' : 'Next'}
              className={`absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/25 hover:bg-white/90 text-white hover:text-[#1D1D1F] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-300 cursor-pointer ${
                hoverZone === 'right'
                  ? 'opacity-100 scale-100'
                  : hoverZone === 'left'
                  ? 'sm:opacity-25 sm:scale-95 opacity-80'
                  : 'sm:opacity-0 sm:scale-95 opacity-80'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bottom Editorial Caption & Action */}
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
              <div className="space-y-1">
                <div className="font-mono-tabular text-[11px] text-white/75">
                  0{heroSlideIndex + 1} / 0{heroSlides.length} · {activeSlide.caption[lang]}
                </div>
                <div className="text-xl sm:text-2xl font-semibold text-white">
                  {activeSlide.label[lang]}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (activeSlide.actionType === 'story') {
                    scrollToSection('story');
                  } else if (activeSlide.product) {
                    setActiveProduct(activeSlide.product);
                  }
                }}
                className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-white/90 hover:bg-white text-[#1D1D1F] text-xs font-semibold backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {activeSlide.ctaLabel[lang]}
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: Coherent Brand Story & Heritage Chapters + Grindvev Craft Mechanics */}
        <section id="story" className="bg-[#111113] text-white py-20 sm:py-28">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">
                {UI_COPY.storySection.eyebrow[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white text-balance">
                {UI_COPY.storySection.title[lang]}
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                {UI_COPY.storySection.desc[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Sequential Historical & Craft Chapters */}
              <div className="lg:col-span-6 space-y-5">
                {BRAND_STORY_CHAPTERS.map((chapter, idx) => {
                  const isActive = activeStoryStep === idx;
                  return (
                    <motion.div
                      key={chapter.id}
                      onViewportEnter={() => setActiveStoryStep(idx)}
                      viewport={{ amount: 0.6 }}
                      onClick={() => setActiveStoryStep(idx)}
                      className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-white/10 border-white/25'
                          : 'bg-white/[0.03] border-white/8 hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono-tabular text-white/50 mb-2">
                        <span>{chapter.era[lang]}</span>
                        <span>0{idx + 1}</span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                        {chapter.headline[lang]}
                      </h3>
                      <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                        {chapter.body[lang]}
                      </p>
                      <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-white/45">
                        {chapter.sourceRef}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Sticky Editorial Documentary Frame */}
              <div className="lg:col-span-6 lg:sticky lg:top-24">
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3.6] bg-[#1A1A1D] border border-white/10 shadow-2xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentStory.id}
                      src={currentStory.image}
                      alt={currentStory.keyword[lang]}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0.35, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-6 right-6 pointer-events-none space-y-1">
                    <div className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-white/70">
                      0{activeStoryStep + 1} / 04 · {currentStory.era[lang]}
                    </div>
                    <div className="text-xl font-semibold text-white">
                      {currentStory.keyword[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Integrated Rigid-Heddle Craft Explainer (#craft) */}
            <div id="craft" className="pt-12 border-t border-white/10 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-7 space-y-2.5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">
                    {UI_COPY.craftLoom.eyebrow[lang]}
                  </p>
                  <h3 className="font-display text-2xl sm:text-4xl font-semibold text-white text-balance">
                    {UI_COPY.craftLoom.title[lang]}
                  </h3>
                </div>
                <p className="lg:col-span-5 text-sm text-white/65 leading-relaxed">
                  {UI_COPY.craftLoom.desc[lang]}
                </p>
              </div>

              <InteractiveLoomStudio
                lang={lang}
                selectedPattern={loomPattern}
                onSelectPattern={setLoomPattern}
                selectedColorway={loomColorway}
                onSelectColorway={setLoomColorway}
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: Debut Collection Parent Grid (Per-Product Independent Colourway Renders) */}
        <section id="collection" className="bg-[#F5F5F7] py-20 sm:py-28">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6E6E73]">
                {UI_COPY.collection.eyebrow[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1D1D1F]">
                {UI_COPY.collection.title[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                {UI_COPY.collection.sub[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PRODUCTS.map((product) => {
                const activeColorway = cardColorways[product.id] ?? product.colorways[0];
                const caption =
                  product.colorwayCaptions[activeColorway]?.[lang] ??
                  COLORWAYS[activeColorway].name[lang];

                return (
                  <article
                    key={product.id}
                    className="group rounded-3xl bg-white border border-black/6 overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-xl"
                  >
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#EAEAEF]">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="w-full h-full block cursor-pointer text-left"
                          aria-label={product.name[lang]}
                        >
                          <ProductVisual
                            lifestyleImage={product.lifestyleImage}
                            imagesByColorway={product.imagesByColorway}
                            detailImagesByColorway={product.detailImagesByColorway}
                            alt={product.name[lang]}
                            patternId={product.patternId}
                            colorwayId={activeColorway}
                            lang={lang}
                            view="lifestyle"
                            className="transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>

                      <div className="p-6 sm:p-7 space-y-2.5">
                        <div className="flex items-center justify-between gap-3 text-xs text-[#6E6E73]">
                          <span className="font-medium text-[#1D1D1F]">
                            {product.categoryLabel[lang]}
                          </span>
                          <span className="truncate">{caption}</span>
                        </div>

                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1D1D1F]">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="text-left hover:text-[var(--forest)] transition-colors cursor-pointer"
                            >
                              {product.name[lang]}
                            </button>
                          </h3>
                          <span className="font-mono-tabular text-base font-semibold text-[#1D1D1F] whitespace-nowrap shrink-0">
                            kr {product.priceNok},–
                          </span>
                        </div>

                        <p className="text-sm text-[#6E6E73] leading-relaxed">
                          {product.shortDesc[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-black/6 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        {product.colorways.map((cid) => {
                          const cw = COLORWAYS[cid];
                          const selected = activeColorway === cid;
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() =>
                                setCardColorways((prev) => ({ ...prev, [product.id]: cid }))
                              }
                              title={cw.name[lang]}
                              aria-label={cw.name[lang]}
                              className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                                selected
                                  ? 'ring-2 ring-[#1D1D1F] ring-offset-2 ring-offset-white'
                                  : 'opacity-75 hover:opacity-100'
                              }`}
                              style={{
                                background: `linear-gradient(135deg, ${cw.warpHex} 45%, ${cw.patternHex} 45%)`,
                                border: '1px solid rgba(0,0,0,0.18)',
                              }}
                            />
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {UI_COPY.collection.viewDetails[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddToCart({
                              product,
                              colorwayId: activeColorway,
                              size: product.defaultSize,
                              quantity: 1,
                            })
                          }
                          className="px-4 py-2 rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                        >
                          + {UI_COPY.collection.quickAdd[lang]}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: Values, Provenance Matrix & Newsletter */}
        <section className="bg-white py-20 sm:py-28">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BRAND_VALUES.map((val, idx) => (
                <div
                  key={val.key}
                  className="p-6 rounded-3xl bg-[#F5F5F7] space-y-2.5"
                >
                  <div className="font-mono-tabular text-xs text-[#6E6E73]">0{idx + 1}</div>
                  <h3 className="font-display text-lg font-semibold text-[#1D1D1F]">
                    {val.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    {val.summary[lang]}
                  </p>
                </div>
              ))}
            </div>

            <div id="provenance" className="pt-10 border-t border-black/8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6E6E73]">
                  {UI_COPY.provenance.eyebrow[lang]}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1D1F] leading-tight">
                  {UI_COPY.provenance.title[lang]}
                </h2>
                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  {UI_COPY.provenance.desc[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => setInfoModal('contact')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-xs font-semibold text-[#1D1D1F] transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'no'
                      ? 'Forhandler & samarbeid'
                      : lang === 'en'
                      ? 'Stockist & weaver inquiries'
                      : '合作与买手店咨询'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="lg:col-span-8">
                <div className="hidden sm:block rounded-3xl border border-black/8 bg-[#F5F5F7]/70 overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-black/8 text-[#6E6E73]">
                        <th className="py-4 px-5 font-medium">
                          {lang === 'no' ? 'Produkt' : lang === 'en' ? 'Product' : '产品'}
                        </th>
                        <th className="py-4 px-5 font-medium">
                          {lang === 'zh' ? '设计' : 'Design'}
                        </th>
                        <th className="py-4 px-5 font-medium">
                          {lang === 'no' ? 'Vev' : lang === 'en' ? 'Weave' : '织造'}
                        </th>
                        <th className="py-4 px-5 font-medium">
                          {lang === 'no' ? 'Montering' : lang === 'en' ? 'Assembly' : '组装'}
                        </th>
                        <th className="py-4 px-5 font-medium">
                          {lang === 'no' ? 'Materialer' : lang === 'en' ? 'Materials' : '材质'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/6 bg-white">
                      {PROVENANCE_MATRIX.map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-4 px-5 font-semibold text-[#1D1D1F]">{row.product[lang]}</td>
                          <td className="py-4 px-5 text-[#6E6E73]">{row.design[lang]}</td>
                          <td className="py-4 px-5 text-[#1D1D1F]">{row.weave[lang]}</td>
                          <td className="py-4 px-5 text-[#6E6E73]">{row.assembly[lang]}</td>
                          <td className="py-4 px-5 text-[#6E6E73]">{row.materials[lang]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="sm:hidden space-y-3">
                  {PROVENANCE_MATRIX.map((row, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[#F5F5F7] space-y-1.5 text-xs">
                      <div className="font-semibold text-sm text-[#1D1D1F]">{row.product[lang]}</div>
                      <div className="flex justify-between text-[#6E6E73]">
                        <span>{lang === 'zh' ? '设计' : 'Design'}:</span>
                        <span className="text-[#1D1D1F]">{row.design[lang]}</span>
                      </div>
                      <div className="flex justify-between text-[#6E6E73]">
                        <span>{lang === 'zh' ? '织造' : 'Weave'}:</span>
                        <span className="text-[#1D1D1F]">{row.weave[lang]}</span>
                      </div>
                      <div className="flex justify-between text-[#6E6E73]">
                        <span>{lang === 'zh' ? '材质' : 'Materials'}:</span>
                        <span className="text-[#1D1D1F]">{row.materials[lang]}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#F5F5F7] p-8 sm:p-14 text-center space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6E6E73]">
                {UI_COPY.newsletter.eyebrow[lang]}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#1D1D1F]">
                {UI_COPY.newsletter.title[lang]}
              </h2>
              <p className="text-sm text-[#6E6E73] max-w-md mx-auto leading-relaxed">
                {UI_COPY.newsletter.sub[lang]}
              </p>

              {newsletterSubscribed ? (
                <div className="inline-block px-6 py-3 rounded-full bg-white text-xs font-semibold text-[var(--forest)] shadow-xs">
                  {UI_COPY.newsletter.thanks[lang]}
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newsletterEmail.trim()) return;
                    setNewsletterSubscribed(true);
                  }}
                  className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-3"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    {UI_COPY.newsletter.placeholder[lang]}
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={UI_COPY.newsletter.placeholder[lang]}
                    className="flex-1 h-12 px-5 rounded-full text-sm bg-white border border-black/8 focus:outline-none focus:border-[var(--forest)]"
                  />
                  <button
                    type="submit"
                    className="h-12 px-7 rounded-full bg-[#1D1D1F] hover:bg-[var(--forest)] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_COPY.newsletter.cta[lang]}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimalist Footer */}
      <footer className="bg-[#F5F5F7] border-t border-black/8 py-14 text-[#1D1D1F]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-black/8">
            <div className="space-y-3">
              <div className="text-lg font-semibold tracking-[0.22em]">ARVVEV</div>
              <p className="text-xs text-[#6E6E73] leading-relaxed max-w-xs">
                {lang === 'no'
                  ? 'Norsk båndvevtradisjon i moderne hverdagstilbehør. Utviklet i Arendal, Agder.'
                  : lang === 'en'
                  ? 'Norwegian narrow-band weaving in contemporary everyday carry. Developed in Arendal, Agder.'
                  : '源于挪威阿伦达尔的当代民族纹样羊毛织造品牌。'}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#1D1D1F]">
                {lang === 'no' ? 'Kolleksjon' : lang === 'en' ? 'Collection' : '产品系列'}
              </div>
              <ul className="space-y-2 text-xs text-[#6E6E73]">
                {PRODUCTS.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setActiveProduct(p)}
                      className="hover:text-[#1D1D1F] cursor-pointer text-left"
                    >
                      {p.name[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#1D1D1F]">
                {lang === 'no' ? 'Kundeservice' : lang === 'en' ? 'Support' : '服务与支持'}
              </div>
              <ul className="space-y-2 text-xs text-[#6E6E73]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('craft')}
                    className="hover:text-[#1D1D1F] cursor-pointer"
                  >
                    {lang === 'no' ? 'Grindvev-teknikk' : lang === 'en' ? 'Rigid-Heddle Craft' : '织造原理演示'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('shipping')}
                    className="hover:text-[#1D1D1F] cursor-pointer"
                  >
                    {lang === 'no' ? 'Frakt & 14 dagers angrerett' : lang === 'en' ? 'Shipping & 14-day Returns' : '配送与 14 天退换'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('faq')}
                    className="hover:text-[#1D1D1F] cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#1D1D1F]">
                {lang === 'no' ? 'Kontakt & Språk' : lang === 'en' ? 'Contact & Language' : '联系与语言'}
              </div>
              <ul className="space-y-2 text-xs text-[#6E6E73]">
                <li>
                  <button
                    type="button"
                    onClick={() => setInfoModal('contact')}
                    className="hover:text-[#1D1D1F] cursor-pointer"
                  >
                    {lang === 'no' ? 'Kontakt / Forhandler' : lang === 'en' ? 'Contact / Stockists' : '合作与联系'}
                  </button>
                </li>
                <li>post@arvvev.no · Arendal</li>
                <li className="pt-2 flex items-center gap-3">
                  {(['no', 'en', 'zh'] as Lang[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`cursor-pointer ${
                        lang === code ? 'font-semibold text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {code === 'no' ? 'Norsk' : code === 'en' ? 'English' : '中文'}
                    </button>
                  ))}
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6E6E73]">
            <span>© 2027 ARVVEV · Arendal, Agder · Alle priser inkl. 25 % mva.</span>
            <span>Arv + Vev = ARVVEV</span>
          </div>
        </div>
      </footer>

      {/* Floating Rounded Toast */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#1D1D1F] text-white text-xs font-medium shadow-2xl">
          {toastMsg}
        </div>
      )}

      {/* Rounded Child Product Detail Modal */}
      <ProductModal
        product={activeProduct}
        initialColorway={activeProduct ? cardColorways[activeProduct.id] : undefined}
        lang={lang}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Rounded Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        lang={lang}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => setCart([])}
      />

      {/* Rounded Support / FAQ / Contact Modal */}
      <InfoModal type={infoModal} lang={lang} onClose={() => setInfoModal(null)} />
    </div>
  );
}
