import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { COLORWAYS, ColorwayId, Lang, Product } from '../data/brandData';

export interface CartItem {
  key: string;
  product: Product;
  colorwayId: ColorwayId;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  lang: Lang;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

const FREE_SHIPPING_THRESHOLD = 750;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'vipps' | 'klarna' | 'card'>('vipps');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderRef, setOrderRef] = useState('ARV-1042');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('cart');
    }
  }, [open, step]);

  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.priceNok * item.quantity, 0);
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 69;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 8999);
    setOrderRef(`ARV-${randomCode}`);
    setStep('confirmed');
    onClear();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'no' ? 'Handlekurv' : lang === 'en' ? 'Shopping bag' : '购物袋'}
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 40, opacity: 0.9 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[440px] h-full sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] rounded-l-3xl sm:rounded-3xl bg-white border border-black/10 flex flex-col justify-between shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/8 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[#1D1D1F]">
            {step === 'confirmed'
              ? lang === 'no'
                ? 'Ordre registrert'
                : lang === 'en'
                ? 'Order confirmed'
                : '订单已确认'
              : step === 'checkout'
              ? lang === 'no'
                ? 'Kasse'
                : lang === 'en'
                ? 'Checkout'
                : '结账'
              : lang === 'no'
              ? 'Handlekurv'
              : lang === 'en'
              ? 'Your bag'
              : '购物袋'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'zh' ? '关闭购物袋' : 'Close bag'}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart View */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#F5F5F7] space-y-2.5">
                  <div className="text-xs text-[#1D1D1F]">
                    {remainingForFreeShipping === 0
                      ? lang === 'no'
                        ? 'Du har kvalifisert for fri frakt i Norge.'
                        : lang === 'en'
                        ? 'You qualify for complimentary shipping in Norway.'
                        : '已享挪威境内免运费礼遇。'
                      : lang === 'no'
                      ? `Legg til kr ${remainingForFreeShipping},– for fri frakt (kr 750,–).`
                      : lang === 'en'
                      ? `Add NOK ${remainingForFreeShipping} more for free shipping (NOK 750).`
                      : `再添 kr ${remainingForFreeShipping} 即可享挪威境内免运费。`}
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-black/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--forest)] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <p className="font-display text-xl font-semibold text-[#1D1D1F]">
                    {lang === 'no'
                      ? 'Kurven er tom.'
                      : lang === 'en'
                      ? 'Your bag is empty.'
                      : '购物袋还是空的。'}
                  </p>
                  <p className="text-sm text-[#6E6E73] max-w-xs mx-auto">
                    {lang === 'no'
                      ? 'Utforsk Agder-kolleksjonen for vevde klokkeremmer og armbånd.'
                      : lang === 'en'
                      ? 'Explore the Agder Collection for woven watch straps and bracelets.'
                      : '浏览 Agder 系列，发现适配腕间与日常的挪威织带配饰。'}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-black/8">
                  {items.map((item) => {
                    const cw = COLORWAYS[item.colorwayId];
                    return (
                      <li key={item.key} className="py-4 flex gap-4">
                        <div className="w-20 h-20 shrink-0 rounded-2xl overflow-hidden bg-[#F5F5F7] border border-black/8">
                          <img
                            src={item.product.imagesByColorway?.[item.colorwayId] ?? item.product.lifestyleImage}
                            alt={item.product.name[lang]}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-semibold text-[#1D1D1F] leading-snug">
                                {item.product.name[lang]}
                              </h3>
                              <p className="text-xs text-[#6E6E73] mt-0.5">
                                {cw.name[lang]} · {item.size}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              aria-label={lang === 'zh' ? '移除' : 'Remove item'}
                              className="text-[#6E6E73] hover:text-[var(--brick)] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-3">
                            <div className="flex items-center rounded-full bg-[#F5F5F7] px-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                className="w-7 h-7 flex items-center justify-center hover:opacity-60 cursor-pointer"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center font-mono-tabular text-xs">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                className="w-7 h-7 flex items-center justify-center hover:opacity-60 cursor-pointer"
                                aria-label="Increase"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-mono-tabular text-sm font-medium text-[#1D1D1F]">
                              kr {item.product.priceNok * item.quantity},–
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-black/8 bg-[#F5F5F7]/70 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6E6E73]">
                    <span>{lang === 'no' ? 'Delsum' : lang === 'en' ? 'Subtotal' : '小计'}</span>
                    <span className="font-mono-tabular">kr {subtotal},–</span>
                  </div>
                  <div className="flex justify-between text-[#6E6E73]">
                    <span>
                      {lang === 'no' ? 'Frakt (Posten)' : lang === 'en' ? 'Shipping' : '运费'}
                    </span>
                    <span className="font-mono-tabular">
                      {shippingCost === 0
                        ? lang === 'no'
                          ? 'Gratis'
                          : lang === 'en'
                          ? 'Free'
                          : '免运费'
                        : `kr ${shippingCost},–`}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#1D1D1F] pt-2 border-t border-black/8">
                    <span>
                      {lang === 'no'
                        ? 'Totalt (inkl. 25 % mva.)'
                        : lang === 'en'
                        ? 'Total (incl. 25% VAT)'
                        : '合计（含 25% 增值税）'}
                    </span>
                    <span className="font-mono-tabular">kr {total},–</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full h-12 rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  {lang === 'no'
                    ? 'Gå til kassen'
                    : lang === 'en'
                    ? 'Proceed to checkout'
                    : '前往结账'}
                </button>
              </div>
            )}
          </>
        )}

        {/* Checkout View */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-5">
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-[#6E6E73]">
                  {lang === 'no'
                    ? 'Betalingsmåte'
                    : lang === 'en'
                    ? 'Payment method'
                    : '支付方式'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'vipps', label: 'Vipps' },
                      { id: 'klarna', label: 'Klarna' },
                      { id: 'card', label: lang === 'no' ? 'Kort' : lang === 'en' ? 'Card' : '银行卡' },
                    ] as const
                  ).map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        paymentMethod === pm.id
                          ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                          : 'bg-[#F5F5F7] text-[#1D1D1F] border-transparent'
                      }`}
                    >
                      {pm.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="chk-name" className="block text-xs text-[#6E6E73] mb-1">
                    {lang === 'no' ? 'Fullt navn' : lang === 'en' ? 'Full name' : '收件人姓名'}
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ingrid Solberg"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#F5F5F7] border border-transparent focus:outline-none focus:border-[var(--forest)]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-email" className="block text-xs text-[#6E6E73] mb-1">
                    {lang === 'no' ? 'E-post' : lang === 'en' ? 'Email' : '电子邮箱'}
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="ingrid@eksempel.no"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#F5F5F7] border border-transparent focus:outline-none focus:border-[var(--forest)]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-addr" className="block text-xs text-[#6E6E73] mb-1">
                    {lang === 'no'
                      ? 'Leveringsadresse'
                      : lang === 'en'
                      ? 'Delivery address'
                      : '收货地址'}
                  </label>
                  <input
                    id="chk-addr"
                    type="text"
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Kirkegaten 14, 4836 Arendal"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#F5F5F7] border border-transparent focus:outline-none focus:border-[var(--forest)]"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F5F7] text-xs text-[#6E6E73] leading-relaxed">
                {lang === 'no'
                  ? 'Konseptbestilling: Ingen reell belastning gjennomføres i denne forhåndsvisningen.'
                  : lang === 'en'
                  ? 'Concept preview checkout: No real charge is processed in this preview.'
                  : '品牌预览结账：此演示环境不会产生真实扣款，实际销售享 14 天退换权益。'}
              </div>
            </div>

            <div className="p-6 border-t border-black/8 bg-[#F5F5F7]/70 space-y-3">
              <div className="flex justify-between text-sm font-semibold">
                <span>{lang === 'no' ? 'Å betale' : lang === 'en' ? 'Total due' : '应付总额'}</span>
                <span className="font-mono-tabular">kr {total},–</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-5 h-12 rounded-full border border-black/15 text-xs font-medium cursor-pointer"
                >
                  {lang === 'no' ? 'Tilbake' : lang === 'en' ? 'Back' : '返回'}
                </button>
                <button
                  type="submit"
                  className="flex-1 h-12 rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'no'
                    ? `Bekreft (${paymentMethod.toUpperCase()})`
                    : lang === 'en'
                    ? `Confirm (${paymentMethod.toUpperCase()})`
                    : `确认下单 (${paymentMethod.toUpperCase()})`}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Confirmed View */}
        {step === 'confirmed' && (
          <div className="flex-1 p-8 flex flex-col justify-center items-start space-y-5">
            <CheckCircle2 className="w-10 h-10 text-[var(--forest)]" />
            <div className="space-y-2">
              <div className="font-mono-tabular text-xs text-[#6E6E73]">
                #{orderRef} · {paymentMethod.toUpperCase()}
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1D1D1F]">
                {lang === 'no'
                  ? `Takk, ${customerName || 'venn'}.`
                  : lang === 'en'
                  ? `Thank you, ${customerName || 'friend'}.`
                  : `感谢支持，${customerName || '朋友'}。`}
              </h3>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                {lang === 'no'
                  ? `Ordrebekreftelse med mønsterhistorikk sendes til ${customerEmail || 'din e-post'}.`
                  : lang === 'en'
                  ? `An order confirmation with pattern provenance has been prepared for ${customerEmail || 'your email'}.`
                  : `包含阿格德尔纹样档案卡的确认回执已发送至 ${customerEmail || '您的邮箱'}。`}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-7 h-11 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold cursor-pointer"
            >
              {lang === 'no' ? 'Tilbake til siden' : lang === 'en' ? 'Return to site' : '返回首页'}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
