import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, Plus, Minus, ChevronDown, Check } from 'lucide-react';
import {
  COLORWAYS,
  ColorwayId,
  Lang,
  PATTERNS,
  Product,
} from '../data/brandData';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  initialColorway?: ColorwayId;
  lang: Lang;
  onClose: () => void;
  onAddToCart: (item: {
    product: Product;
    colorwayId: ColorwayId;
    size: string;
    quantity: number;
  }) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialColorway,
  lang,
  onClose,
  onAddToCart,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorwayId>('natur-rod');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [qty, setQty] = useState<number>(1);
  const [view, setView] = useState<'lifestyle' | 'detail' | 'back'>('lifestyle');
  const [openAccordion, setOpenAccordion] = useState<string>('materials');
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);

  useEffect(() => {
    if (!product) return;
    setSelectedColor(
      initialColorway && product.colorways.includes(initialColorway)
        ? initialColorway
        : product.colorways[0]
    );
    setSelectedSize(product.defaultSize);
    setQty(1);
    setView('lifestyle');
    setOpenAccordion('materials');
    setShowSizeGuide(false);
  }, [product, initialColorway]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const pattern = PATTERNS[product.patternId];
  const colorway = COLORWAYS[selectedColor];

  const accordions = [
    {
      id: 'materials',
      title:
        lang === 'no'
          ? 'Materialer & mål'
          : lang === 'en'
          ? 'Materials & dimensions'
          : '材质与尺寸规格',
      content: product.materialsDetail[lang],
    },
    {
      id: 'care',
      title:
        lang === 'no'
          ? 'Pleie & holdbarhet'
          : lang === 'en'
          ? 'Care & longevity'
          : '日常洗护与保养',
      content: product.careDetail[lang],
    },
    {
      id: 'story',
      title:
        lang === 'no'
          ? 'Historien bak mønsteret'
          : lang === 'en'
          ? 'Pattern provenance'
          : '纹样考据与来源',
      content: `${pattern.originNote[lang]} ${pattern.adaptationNote[lang]} (${pattern.source})`,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={product.name[lang]}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl rounded-3xl bg-white border border-black/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[92vh] overflow-y-auto overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'zh' ? '关闭窗口' : 'Close dialog'}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center bg-white/90 backdrop-blur border border-black/10 text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors cursor-pointer shadow-xs"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Gallery Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-[#F5F5F7] border-b lg:border-b-0 lg:border-r border-black/8">
          <div className="aspect-[4/3.6] w-full">
            <ProductVisual
              lifestyleImage={product.lifestyleImage}
              imagesByColorway={product.imagesByColorway}
              detailImagesByColorway={product.detailImagesByColorway}
              alt={product.name[lang]}
              patternId={product.patternId}
              colorwayId={selectedColor}
              lang={lang}
              view={view}
            />
          </div>

          {/* Rounded Segmented View Switcher */}
          <div className="p-4 flex items-center justify-center bg-[#F5F5F7]">
            <div className="inline-flex p-1 rounded-full bg-black/6 border border-black/5">
              {(
                [
                  {
                    id: 'lifestyle',
                    no: product.category === 'bag' ? 'Produktbilde' : 'På håndleddet',
                    en: product.category === 'bag' ? 'Product View' : 'On Wrist',
                    zh: product.category === 'bag' ? '产品实景' : '佩戴实景',
                  },
                  { id: 'detail', no: 'Detalj & ull', en: 'Craft & Wool', zh: '质感细节' },
                  { id: 'back', no: 'Kulturkort', en: 'Provenance Card', zh: '溯源卡片' },
                ] as const
              ).map((tab) => {
                const active = view === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setView(tab.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#1D1D1F] shadow-xs'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {tab[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Purchase Column (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
          <div className="space-y-5">
            <div className="space-y-1.5 pr-8">
              <div className="text-xs text-[#6E6E73]">
                {pattern.region[lang]} · {product.widthLabel}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] leading-tight">
                {product.name[lang]}
              </h2>
              <div className="pt-1 flex items-baseline gap-3">
                <span className="font-mono-tabular text-lg font-semibold text-[#1D1D1F]">
                  kr {product.priceNok},–
                </span>
                <span className="text-xs text-[#6E6E73]">
                  {lang === 'no' ? 'Inkl. 25 % mva.' : lang === 'en' ? 'Incl. 25% VAT' : '含 25% 挪威增值税'}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#424245] leading-relaxed">{product.shortDesc[lang]}</p>

            {/* Colourway Selector */}
            <div className="space-y-2.5 pt-3 border-t border-black/8">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6E6E73]">
                  {lang === 'no' ? 'Farge' : lang === 'en' ? 'Colour' : '配色'}
                </span>
                <span className="font-medium text-[#1D1D1F]">{colorway.name[lang]}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.colorways.map((cid) => {
                  const cw = COLORWAYS[cid];
                  const active = selectedColor === cid;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => setSelectedColor(cid)}
                      aria-label={cw.name[lang]}
                      className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                        active
                          ? 'ring-2 ring-[#1D1D1F] ring-offset-2 ring-offset-white'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${cw.warpHex} 45%, ${cw.patternHex} 45%)`,
                        border: '1px solid rgba(0,0,0,0.18)',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6E6E73]">
                  {lang === 'no' ? 'Størrelse' : lang === 'en' ? 'Size' : '规格尺寸'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((s) => !s)}
                  className="text-xs underline underline-offset-4 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                >
                  {lang === 'no' ? 'Størrelsesguide' : lang === 'en' ? 'Size guide' : '尺码参考'}
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono-tabular border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                          : 'bg-[#F5F5F7] text-[#1D1D1F] border-transparent hover:border-black/20'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="p-3.5 rounded-2xl bg-[#F5F5F7] text-xs text-[#6E6E73] leading-relaxed">
                  {lang === 'no'
                    ? '20 mm passer de fleste minimalistiske urkasser og standard adaptere. For armbånd: S/M passer 15–17 cm håndledd, M/L passer 17–19,5 cm.'
                    : lang === 'en'
                    ? '20 mm fits standard lug widths and smartwatch adapters. Bracelets: S/M fits 15–17 cm wrists; M/L fits 17–19.5 cm.'
                    : '20 mm 表带适配常见机械表及智能手表转接表耳；手链 S/M 适合 15–17 cm 腕围，M/L 适合 17–19.5 cm 腕围。'}
                </div>
              )}
            </div>

            {/* Quantity & Add to Bag */}
            <div className="flex items-stretch gap-3 pt-2">
              <div className="flex items-center rounded-full bg-[#F5F5F7] px-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-11 flex items-center justify-center text-[#1D1D1F] hover:opacity-60 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-mono-tabular text-sm">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-11 flex items-center justify-center text-[#1D1D1F] hover:opacity-60 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart({
                    product,
                    colorwayId: selectedColor,
                    size: selectedSize,
                    quantity: qty,
                  });
                  onClose();
                }}
                className="flex-1 h-12 px-6 rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'no'
                  ? 'Legg i handlekurv'
                  : lang === 'en'
                  ? 'Add to bag'
                  : '加入购物袋'}
              </button>
            </div>

            {/* Trust Lines */}
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#6E6E73] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[var(--forest)]" />
                {lang === 'no'
                  ? '2–5 virkedager levering'
                  : lang === 'en'
                  ? 'Ships in 2–5 business days'
                  : '2–5 个工作日发出'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[var(--forest)]" />
                {lang === 'no'
                  ? '14 dagers angrerett'
                  : lang === 'en'
                  ? '14-day returns'
                  : '14 天退换保障'}
              </span>
            </div>

            {/* Accordions */}
            <div className="border-t border-black/8 divide-y divide-black/8">
              {accordions.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : item.id)}
                      className="w-full py-3.5 flex items-center justify-between text-left text-xs font-semibold text-[#1D1D1F] cursor-pointer"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6E6E73] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-xs text-[#6E6E73] leading-relaxed">{item.content}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F5F5F7] space-y-1 text-xs text-[#6E6E73]">
            <div className="font-medium text-[#1D1D1F]">
              {product.originDesign[lang]} · {product.originWeave[lang]}
            </div>
            <div className="italic">{product.artisanNote[lang]}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
