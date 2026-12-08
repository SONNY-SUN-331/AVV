import React, { useState } from 'react';
import { COLORWAYS, ColorwayId, Lang, PatternId } from '../data/brandData';

interface ProductVisualProps {
  lifestyleImage: string;
  imagesByColorway?: Partial<Record<ColorwayId, string>>;
  detailImagesByColorway?: Partial<Record<ColorwayId, string>>;
  alt: string;
  patternId: PatternId;
  colorwayId: ColorwayId;
  lang: Lang;
  view?: 'lifestyle' | 'detail' | 'back';
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  lifestyleImage,
  imagesByColorway,
  detailImagesByColorway,
  alt,
  patternId,
  colorwayId,
  lang,
  view = 'lifestyle',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const colorway = COLORWAYS[colorwayId];
  const resolvedLifestyle = imagesByColorway?.[colorwayId] ?? lifestyleImage;
  const resolvedDetail = detailImagesByColorway?.[colorwayId] ?? colorway.macroImage;

  if (view === 'detail') {
    return (
      <div className={`relative w-full h-full bg-[#1C1C1E] overflow-hidden ${className}`}>
        <img
          src={resolvedDetail}
          alt={`${alt} — ${colorway.name[lang]}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
          <span className="font-medium">{colorway.name[lang]}</span>
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-white/75">
            {lang === 'no' ? 'Detalj & Ull' : lang === 'en' ? 'Studio & Wool' : '质感与细节'}
          </span>
        </div>
      </div>
    );
  }

  if (view === 'back') {
    return (
      <div
        className={`relative w-full h-full bg-[#F5F5F7] flex flex-col items-center justify-center p-8 ${className}`}
      >
        <div className="w-64 rounded-2xl border border-black/10 bg-white p-5 flex flex-col justify-between shadow-sm space-y-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6E6E73]">
            ARVVEV · AGDER ARCHIVE
          </div>
          <div className="h-24 w-full rounded-xl overflow-hidden border border-black/10">
            <img
              src={colorway.macroImage}
              alt="Wool archive specimen"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1.5 border-t border-black/8 pt-3">
            <div className="text-xs font-semibold text-[#1D1D1F]">
              {lang === 'no' ? 'Kulturkort' : lang === 'en' ? 'Provenance Card' : '文化溯源卡'}
            </div>
            <div className="text-[11px] text-[#6E6E73] leading-relaxed">
              {lang === 'no'
                ? 'Leveres i ubleket papir med mønsterets opprinnelse, kilde og vaskeanvisning.'
                : lang === 'en'
                ? 'Enclosed in unbleached paper with archival pattern origin and care notes.'
                : `随附未漂白再生纸档案卡（${patternId.toUpperCase()}），注明纹样起源与羊毛护理指南。`}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#EAEAEF] overflow-hidden ${className}`}>
      {!imgError ? (
        <img
          src={resolvedLifestyle}
          alt={`${alt} — ${colorway.name[lang]}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#F5F5F7] text-xs text-[#6E6E73]">
          {alt}
        </div>
      )}
    </div>
  );
};
