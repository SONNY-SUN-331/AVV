import React, { useEffect, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import {
  COLORWAYS,
  ColorwayId,
  Lang,
  PATTERNS,
  PatternId,
} from '../data/brandData';
import { WovenBandCanvas } from './WovenBandCanvas';

interface InteractiveLoomStudioProps {
  lang: Lang;
  selectedPattern: PatternId;
  onSelectPattern: (id: PatternId) => void;
  selectedColorway: ColorwayId;
  onSelectColorway: (id: ColorwayId) => void;
}

export const InteractiveLoomStudio: React.FC<InteractiveLoomStudioProps> = ({
  lang,
  selectedPattern,
  onSelectPattern,
  selectedColorway,
  onSelectColorway,
}) => {
  const [activePick, setActivePick] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const pattern = PATTERNS[selectedPattern];
  const colorway = COLORWAYS[selectedColorway];
  const matrix = pattern.matrix;
  const rowsCount = matrix.length;
  const currentPickRow = matrix[activePick] || matrix[0];
  const shuttleDirectionRight = activePick % 2 === 0;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActivePick((prev) => (prev + 1) % rowsCount);
    }, 420);
    return () => window.clearInterval(timer);
  }, [isPlaying, rowsCount]);

  return (
    <div className="rounded-3xl bg-[#1A1A1D] border border-white/10 overflow-hidden shadow-2xl">
      {/* Top Pattern Archive & Yarn Tone Bar */}
      <div className="px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(PATTERNS) as PatternId[]).map((pid) => {
            const active = selectedPattern === pid;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onSelectPattern(pid)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#1D1D1F]'
                    : 'bg-white/6 text-white/75 hover:text-white border border-white/10'
                }`}
              >
                {PATTERNS[pid].name} · {PATTERNS[pid].region[lang]}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs text-white/55">
            {lang === 'no' ? 'Garnpalett:' : lang === 'en' ? 'Yarn palette:' : '纱线配色演示：'}
          </span>
          {(Object.keys(COLORWAYS) as ColorwayId[]).map((cid) => {
            const cw = COLORWAYS[cid];
            const active = selectedColorway === cid;
            return (
              <button
                key={cid}
                type="button"
                onClick={() => onSelectColorway(cid)}
                title={cw.name[lang]}
                aria-label={cw.name[lang]}
                className={`w-5 h-5 rounded-full transition-transform cursor-pointer ${
                  active ? 'ring-2 ring-white scale-110' : 'opacity-65 hover:opacity-100'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${cw.warpHex} 45%, ${cw.patternHex} 45%)`,
                  border: '1px solid rgba(255,255,255,0.35)',
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Main Rigid-Heddle Craft Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-white/65">
              {lang === 'no'
                ? 'Dra glidebryteren for å føre skyttelen gjennom de 15 renningstrådene'
                : lang === 'en'
                ? 'Scrub the pick slider to pass the wooden shuttle through the 15 warp threads'
                : '拖动下方织造进度条或点击自动织造，观察木梭如何穿梭 15 根经线形成挑花'}
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1D1D1F] text-xs font-semibold hover:bg-white/90 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>
                {isPlaying
                  ? lang === 'zh'
                    ? '暂停织造'
                    : 'Pause'
                  : lang === 'no'
                  ? 'Vev automatisk'
                  : lang === 'en'
                  ? 'Auto-weave'
                  : '自动织造'}
              </span>
            </button>
          </div>

          <div className="rounded-2xl bg-[#111113] border border-white/10 p-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono-tabular text-xs text-white/60">
                <span>
                  {lang === 'zh' ? '当前梭口' : 'SHED'} #{String(activePick + 1).padStart(2, '0')} / {rowsCount}
                </span>
                <span>
                  {shuttleDirectionRight ? '→' : '←'} {lang === 'zh' ? '木梭穿纬方向' : 'SHUTTLE PASS'}
                </span>
              </div>

              <svg viewBox="0 0 320 120" className="w-full h-32 rounded-xl bg-[#19191C] border border-white/10">
                <line x1="16" y1="60" x2="304" y2="60" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
                {currentPickRow.map((val, idx) => {
                  const cx = 32 + idx * 18.2;
                  const isRaised = val === 1 || (val === 0 && (activePick + idx) % 2 === 0);
                  const cy = isRaised ? 32 : 88;
                  const fill =
                    val === 1
                      ? colorway.patternHex
                      : val === 2
                      ? colorway.borderHex
                      : colorway.warpHex;
                  return (
                    <g key={`warp-${idx}`} className="transition-all duration-300">
                      <line x1={cx} y1="14" x2={cx} y2="106" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                      <circle cx={cx} cy={cy} r="5.5" fill={fill} stroke="#FFFFFF" strokeWidth="1" />
                    </g>
                  );
                })}
                <rect
                  x={shuttleDirectionRight ? 36 : 186}
                  y="54"
                  width="98"
                  height="12"
                  rx="6"
                  fill="#D2B99B"
                  className="transition-all duration-300"
                />
              </svg>
            </div>

            <input
              type="range"
              min={0}
              max={rowsCount - 1}
              value={activePick}
              onChange={(e) => {
                setIsPlaying(false);
                setActivePick(Number(e.target.value));
              }}
              aria-label="Weave pick scrubber"
              className="w-full accent-white cursor-pointer"
            />

            <div className="h-24 rounded-xl overflow-hidden border border-white/15">
              <WovenBandCanvas
                patternId={selectedPattern}
                colorwayId={selectedColorway}
                orientation="horizontal"
                repeats={2}
                highlightPick={activePick}
              />
            </div>
          </div>
        </div>

        {/* Right Pattern Archive Specification Panel (4 cols) */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#151518]">
          <div className="space-y-5">
            <div>
              <div className="text-xs text-white/50">{pattern.region[lang]}</div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white mt-1 tracking-tight">
                {pattern.name}
              </h3>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">{pattern.originNote[lang]}</p>
            <p className="text-sm text-white/55 leading-relaxed">{pattern.adaptationNote[lang]}</p>

            <dl className="border-t border-white/10 divide-y divide-white/10 text-xs">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-white/50">
                  {lang === 'no' ? 'Teknikk' : lang === 'en' ? 'Technique' : '编织技法'}
                </dt>
                <dd className="text-right text-white/90 font-medium">{pattern.technique[lang]}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-white/50">
                  {lang === 'no' ? 'Materialer' : lang === 'en' ? 'Materials' : '纱线材质'}
                </dt>
                <dd className="text-right text-white/90">{pattern.materials[lang]}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-white/50">
                  {lang === 'no' ? 'Bredde' : lang === 'en' ? 'Width' : '织带宽度'}
                </dt>
                <dd className="text-right font-mono-tabular text-white/90">{pattern.widthMm} mm</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-white/50">
                  {lang === 'no' ? 'Arkivkilde' : lang === 'en' ? 'Source' : '文献出处'}
                </dt>
                <dd className="text-right text-white/80">{pattern.source}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/45">
            <span>ARVVEV · Agder Archive</span>
            <span className="font-mono-tabular">15 × 24</span>
          </div>
        </div>
      </div>
    </div>
  );
};
