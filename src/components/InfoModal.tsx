import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, ChevronDown, Check } from 'lucide-react';
import { FAQ_ITEMS, Lang } from '../data/brandData';

export type InfoModalType = 'faq' | 'shipping' | 'contact' | null;

interface InfoModalProps {
  type: InfoModalType;
  lang: Lang;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ type, lang, onClose }) => {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [topic, setTopic] = useState<string>('wholesale');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    if (!type) return;
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const titles: Record<Exclude<InfoModalType, null>, Record<Lang, string>> = {
    faq: {
      no: 'Ofte stilte spørsmål',
      en: 'Frequently Asked Questions',
      zh: '常见问题解答',
    },
    shipping: {
      no: 'Frakt, levering & angrerett',
      en: 'Shipping, Returns & VAT',
      zh: '配送、税费与退换政策',
    },
    contact: {
      no: 'Kontakt & Forhandler',
      en: 'Contact & Stockist Inquiry',
      zh: '联系我们与买手合作',
    },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={titles[type][lang]}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl rounded-3xl bg-white border border-black/10 shadow-2xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-black/8 flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#1D1D1F]">
            {titles[type][lang]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'zh' ? '关闭' : 'Close'}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {type === 'faq' && (
            <div className="divide-y divide-black/8">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="w-full py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#1D1D1F]">
                        {item.q[lang]}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#6E6E73] transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="pb-4 text-sm text-[#6E6E73] leading-relaxed">
                        {item.a[lang]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {type === 'shipping' && (
            <div className="space-y-6 text-sm text-[#1D1D1F] leading-relaxed">
              <div className="p-5 rounded-2xl bg-[#F5F5F7] space-y-2">
                <h3 className="font-semibold text-base">
                  {lang === 'no'
                    ? 'Levering i Norge'
                    : lang === 'en'
                    ? 'Domestic Shipping (Norway)'
                    : '挪威境内配送'}
                </h3>
                <p className="text-[#6E6E73]">
                  {lang === 'no'
                    ? 'Lagerførte bånd sendes fra Arendal innen 2–5 virkedager med Posten / Bring. Frakt kr 69,– (gratis over kr 750,–).'
                    : lang === 'en'
                    ? 'In-stock pieces dispatch from Arendal within 2–5 business days via Posten / Bring. NOK 69 shipping (free over NOK 750).'
                    : '现货于 2–5 个工作日内从阿伦达尔通过 Posten / Bring 发出。标准运费 kr 69，满 kr 750 免运费。'}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F5F5F7] space-y-2">
                <h3 className="font-semibold text-base">
                  {lang === 'no'
                    ? 'MVA & internasjonale sendinger'
                    : lang === 'en'
                    ? 'VAT & International Orders'
                    : '税费与跨境配送'}
                </h3>
                <p className="text-[#6E6E73]">
                  {lang === 'no'
                    ? 'Alle priser inkluderer 25 % norsk mva. Ved sending utenfor Norge kan lokal toll og mva. tilkomme.'
                    : lang === 'en'
                    ? 'All prices in NOK include 25% Norwegian VAT. International orders outside Norway may incur local import duties.'
                    : '所有挪威克朗标价均已含 25% 挪威增值税（MVA）；发往挪威境外的订单可能需由收件方承担当地进口税费。'}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F5F5F7] space-y-2">
                <h3 className="font-semibold text-base">
                  {lang === 'no'
                    ? '14 dagers angrerett'
                    : lang === 'en'
                    ? '14-Day Right of Withdrawal'
                    : '14 天退换保障'}
                </h3>
                <p className="text-[#6E6E73]">
                  {lang === 'no'
                    ? 'Full 14 dagers angrerett fra mottatt levering. Returneres ubrukt i originalemballasje med kulturkortet.'
                    : lang === 'en'
                    ? 'Full 14-day return window from delivery. Return unworn in the original paper sleeve with the provenance card.'
                    : '自签收起享 14 天退换权益，需保持全新未使用状态并连同原包装及纹样档案卡一并寄回。'}
                </p>
              </div>
            </div>
          )}

          {type === 'contact' && (
            <>
              {submitted ? (
                <div className="py-10 space-y-3">
                  <Check className="w-8 h-8 text-[var(--forest)]" />
                  <h3 className="font-display text-xl font-semibold text-[#1D1D1F]">
                    {lang === 'no'
                      ? 'Takk for henvendelsen!'
                      : lang === 'en'
                      ? 'Thank you for reaching out.'
                      : '已收到您的留言。'}
                  </h3>
                  <p className="text-sm text-[#6E6E73]">
                    {lang === 'no'
                      ? 'Vi svarer vanligvis innen 1–2 virkedager fra Arendal.'
                      : lang === 'en'
                      ? 'We usually reply within 1–2 business days from Arendal.'
                      : '我们通常会在 1–2 个工作日内由阿伦达尔团队回复您。'}
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    {lang === 'no'
                      ? 'Ta kontakt angående kommisjonssalg, museumsbutikker, presse eller samarbeid med vevere.'
                      : lang === 'en'
                      ? 'Reach out regarding consignment, museum shops, press materials, or weaving collaborations.'
                      : '欢迎联系咨询博物馆商店寄售、买手店合作、媒体报道或织匠联名事宜。'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs text-[#6E6E73] mb-1">
                        {lang === 'no' ? 'Navn' : lang === 'en' ? 'Name' : '姓名'}
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#F5F5F7] border border-transparent focus:outline-none focus:border-[var(--forest)]"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs text-[#6E6E73] mb-1">
                        {lang === 'no' ? 'E-post' : lang === 'en' ? 'Email' : '电子邮箱'}
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#F5F5F7] border border-transparent focus:outline-none focus:border-[var(--forest)]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-topic" className="block text-xs text-[#6E6E73] mb-1">
                      {lang === 'no' ? 'Emne' : lang === 'en' ? 'Topic' : '咨询类别'}
                    </label>
                    <select
                      id="c-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#F5F5F7] border border-transparent focus:outline-none focus:border-[var(--forest)]"
                    >
                      <option value="wholesale">
                        {lang === 'no'
                          ? 'Forhandler / Museumsbutikk'
                          : lang === 'en'
                          ? 'Wholesale / Museum Stockist'
                          : '买手店 / 博物馆商店合作'}
                      </option>
                      <option value="artisan">
                        {lang === 'no'
                          ? 'Samarbeid med vever'
                          : lang === 'en'
                          ? 'Weaver Collaboration'
                          : '织匠与工艺合作'}
                      </option>
                      <option value="press">
                        {lang === 'no' ? 'Presse' : lang === 'en' ? 'Press' : '媒体与新闻资料'}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="block text-xs text-[#6E6E73] mb-1">
                      {lang === 'no' ? 'Melding' : lang === 'en' ? 'Message' : '留言内容'}
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#F5F5F7] border border-transparent focus:outline-none focus:border-[var(--forest)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-7 rounded-full bg-[var(--forest)] hover:bg-[var(--forest-dark)] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'no' ? 'Send melding' : lang === 'en' ? 'Send inquiry' : '发送留言'}
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
