import React, { useEffect, useRef } from 'react';
import { COLORWAYS, ColorwayId, PATTERNS, PatternId } from '../data/brandData';

interface WovenBandCanvasProps {
  patternId: PatternId;
  colorwayId: ColorwayId;
  orientation?: 'horizontal' | 'vertical';
  repeats?: number;
  highlightPick?: number | null;
  hoveredCell?: { row: number; col: number } | null;
  onHoverCell?: (cell: { row: number; col: number; type: number } | null) => void;
  showWeaveTexture?: boolean;
  className?: string;
}

function shadeHex(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `rgb(${r}, ${g}, ${b})`;
}

export const WovenBandCanvas: React.FC<WovenBandCanvasProps> = ({
  patternId,
  colorwayId,
  orientation = 'horizontal',
  repeats = 3,
  highlightPick = null,
  hoveredCell = null,
  onHoverCell,
  showWeaveTexture = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pattern = PATTERNS[patternId];
  const colorway = COLORWAYS[colorwayId];
  const matrix = pattern.matrix;
  const rowsPerRepeat = matrix.length;
  const colsCount = matrix[0].length;
  const totalPicks = rowsPerRepeat * repeats;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(rect.width, 160);
    const height = Math.max(rect.height, 48);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, width, height);

    // Base weft shadow backing
    ctx.fillStyle = shadeHex(colorway.weftHex, -22);
    ctx.fillRect(0, 0, width, height);

    const cellW = orientation === 'horizontal' ? width / totalPicks : width / colsCount;
    const cellH = orientation === 'horizontal' ? height / colsCount : height / totalPicks;

    // Draw subtle weft horizontal/cross threads first
    for (let p = 0; p < totalPicks; p++) {
      const isActivePick = highlightPick !== null && p % rowsPerRepeat === highlightPick;
      if (orientation === 'horizontal') {
        const x = p * cellW;
        ctx.fillStyle = isActivePick ? '#D9A760' : shadeHex(colorway.weftHex, (p % 2 === 0 ? 4 : -8));
        ctx.fillRect(x + 0.5, 0, Math.max(1, cellW - 1), height);
      } else {
        const y = p * cellH;
        ctx.fillStyle = isActivePick ? '#D9A760' : shadeHex(colorway.weftHex, (p % 2 === 0 ? 4 : -8));
        ctx.fillRect(0, y + 0.5, width, Math.max(1, cellH - 1));
      }
    }

    // Draw individual warp intersections with woven bevel & fiber twist
    for (let p = 0; p < totalPicks; p++) {
      const matRow = p % rowsPerRepeat;
      const rowData = matrix[matRow];
      const isHighlightedRow = highlightPick !== null && matRow === highlightPick;

      for (let c = 0; c < colsCount; c++) {
        const val = rowData[c];
        const x = orientation === 'horizontal' ? p * cellW : c * cellW;
        const y = orientation === 'horizontal' ? c * cellH : p * cellH;

        let baseColor = colorway.warpHex;
        if (val === 1) baseColor = colorway.patternHex;
        else if (val === 2) baseColor = colorway.borderHex;

        // Subtle over/under alternating warp rib
        const isRaisedFloat = val === 1 || val === 2 || (p + c) % 2 === 0;
        const padX = orientation === 'horizontal' ? 0.6 : 1.1;
        const padY = orientation === 'horizontal' ? 1.1 : 0.6;

        if (isRaisedFloat || !showWeaveTexture) {
          const grad =
            orientation === 'horizontal'
              ? ctx.createLinearGradient(x, y, x, y + cellH)
              : ctx.createLinearGradient(x, y, x + cellW, y);

          grad.addColorStop(0, shadeHex(baseColor, -14));
          grad.addColorStop(0.5, shadeHex(baseColor, val === 1 ? 10 : 6));
          grad.addColorStop(1, shadeHex(baseColor, -18));

          ctx.fillStyle = grad;
          ctx.fillRect(x + padX * 0.5, y + padY * 0.5, Math.max(1, cellW - padX), Math.max(1, cellH - padY));

          // Subtle diagonal wool yarn twist lines for pattern floats
          if (showWeaveTexture && val === 1 && cellW > 5 && cellH > 5) {
            ctx.strokeStyle = shadeHex(baseColor, 24);
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(x + 1.5, y + cellH - 1.5);
            ctx.lineTo(x + cellW - 1.5, y + 1.5);
            ctx.stroke();
          }
        } else {
          // Recessed ground thread where weft crosses over
          ctx.fillStyle = shadeHex(colorway.weftHex, -4);
          ctx.fillRect(x + 0.5, y + 0.5, Math.max(1, cellW - 1), Math.max(1, cellH - 1));
        }

        // Highlight active shuttle pick
        if (isHighlightedRow) {
          ctx.fillStyle = 'rgba(251, 248, 241, 0.22)';
          ctx.fillRect(x, y, cellW, cellH);
        }

        // Highlight hovered cell
        if (hoveredCell && hoveredCell.row === matRow && hoveredCell.col === c) {
          ctx.strokeStyle = '#FBF8F1';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x + 1, y + 1, Math.max(2, cellW - 2), Math.max(2, cellH - 2));
        }
      }
    }

    // Selvedge crisp woven outer border highlight
    ctx.strokeStyle = 'rgba(42, 41, 37, 0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, width - 1, height - 1);
  }, [patternId, colorwayId, orientation, repeats, highlightPick, hoveredCell, showWeaveTexture, matrix, rowsPerRepeat, colsCount, totalPicks, colorway]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!onHoverCell || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    if (orientation === 'horizontal') {
      const pick = Math.floor((relX / rect.width) * totalPicks);
      const col = Math.floor((relY / rect.height) * colsCount);
      const row = ((pick % rowsPerRepeat) + rowsPerRepeat) % rowsPerRepeat;
      const safeCol = Math.max(0, Math.min(colsCount - 1, col));
      onHoverCell({ row, col: safeCol, type: matrix[row][safeCol] });
    } else {
      const col = Math.floor((relX / rect.width) * colsCount);
      const pick = Math.floor((relY / rect.height) * totalPicks);
      const row = ((pick % rowsPerRepeat) + rowsPerRepeat) % rowsPerRepeat;
      const safeCol = Math.max(0, Math.min(colsCount - 1, col));
      onHoverCell({ row, col: safeCol, type: matrix[row][safeCol] });
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => onHoverCell?.(null)}
      className={`block w-full h-full ${onHoverCell ? 'cursor-crosshair' : ''} ${className}`}
      aria-label={`${pattern.name} woven textile pattern in ${colorway.name.en}`}
    />
  );
};
