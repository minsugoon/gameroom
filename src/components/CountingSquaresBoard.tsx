import React, { useEffect, useState } from 'react';

export interface CountingSquaresData {
  target: number;
  grid: number[][];
}

interface CellCoord {
  r: number;
  c: number;
}

interface CountingSquaresBoardProps {
  data: CountingSquaresData;
}

export const CountingSquaresBoard: React.FC<CountingSquaresBoardProps> = ({ data }) => {
  const [startCell, setStartCell] = useState<CellCoord | null>(null);
  const [endCell, setEndCell] = useState<CellCoord | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handlePointerUp = () => {
      setIsDragging(false);
    };
    window.addEventListener('pointerup', handlePointerUp);
    return () => window.removeEventListener('pointerup', handlePointerUp);
  }, []);

  const minR = startCell && endCell ? Math.min(startCell.r, endCell.r) : -1;
  const maxR = startCell && endCell ? Math.max(startCell.r, endCell.r) : -1;
  const minC = startCell && endCell ? Math.min(startCell.c, endCell.c) : -1;
  const maxC = startCell && endCell ? Math.max(startCell.c, endCell.c) : -1;

  let selectedSum = 0;
  let hasSelection = false;

  if (startCell && endCell) {
    hasSelection = true;
    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        selectedSum += data.grid[r]?.[c] ?? 0;
      }
    }
  }

  const isCellSelected = (r: number, c: number) =>
    hasSelection && r >= minR && r <= maxR && c >= minC && c <= maxC;

  const isMatch = hasSelection && selectedSum === data.target;
  const isOver = hasSelection && selectedSum > data.target;

  return (
    <div className="mt-4 p-3.5 bg-[#090a0f] border-2 border-[#d4af37]/45 shadow-[0_0_0_2px_#050507,inset_0_0_0_2px_rgba(255,255,255,0.04)] select-none">
      {/* Pixel Board HUD Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b-2 border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block w-2.5 h-2.5 bg-[#d4af37] shadow-[2px_2px_0_#5c4309]"
          />
          <span className="font-mono-tabular text-xs font-bold tracking-[0.14em] text-[#f3e5ab]">
            TARGET : {data.target}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono-tabular text-xs">
          {hasSelection ? (
            <>
              <span
                className={`font-bold ${
                  isMatch
                    ? 'text-[#f3e5ab]'
                    : isOver
                    ? 'text-[#ff6961]'
                    : 'text-[#cbd5e1]'
                }`}
              >
                SUM : {selectedSum}
                {isMatch ? ' (일치)' : ''}
              </span>
              <button
                type="button"
                onClick={() => {
                  setStartCell(null);
                  setEndCell(null);
                }}
                className="px-1.5 py-0.5 border border-white/20 text-[10px] text-[#9c9ca6] hover:text-[#f3f2ee] hover:border-[#d4af37]/60 cursor-pointer"
              >
                초기화
              </button>
            </>
          ) : (
            <span className="text-[11px] text-[#8e8e93]">드래그하여 합계 확인</span>
          )}
        </div>
      </div>

      {/* 2D Pixel 4x4 Grid */}
      <div
        className="grid grid-cols-4 gap-1.5 p-1.5 bg-[#050608] border-2 border-[#2a2d3a] touch-none"
        role="grid"
        aria-label="4x4 네모세기 격자판"
      >
        {data.grid.map((row, r) =>
          row.map((val, c) => {
            const selected = isCellSelected(r, c);
            const isTopEdge = selected && r === minR;
            const isBottomEdge = selected && r === maxR;
            const isLeftEdge = selected && c === minC;
            const isRightEdge = selected && c === maxC;

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setStartCell({ r, c });
                  setEndCell({ r, c });
                  setIsDragging(true);
                }}
                onPointerEnter={() => {
                  if (isDragging) {
                    setEndCell({ r, c });
                  }
                }}
                className={`relative h-13 sm:h-14 flex items-center justify-center font-mono-tabular text-base sm:text-lg font-bold transition-colors cursor-crosshair focus-visible:outline-2 focus-visible:outline-[#d4af37] ${
                  selected
                    ? isMatch
                      ? 'bg-[#d4af37]/28 text-[#fff3c4]'
                      : isOver
                      ? 'bg-[#ff453a]/20 text-[#ffb4ae]'
                      : 'bg-[#d4af37]/16 text-[#f3e5ab]'
                    : val === 0
                    ? 'bg-[#0e1017] text-transparent hover:bg-[#151824]'
                    : val > data.target
                    ? 'bg-[#17131a] text-[#8e8e93] hover:bg-[#1e1822]'
                    : 'bg-[#141722] text-[#f3f2ee] hover:bg-[#1b2030]'
                }`}
                style={{
                  boxShadow: selected
                    ? `inset ${isLeftEdge ? '2px' : '0px'} ${isTopEdge ? '2px' : '0px'} 0 0 ${
                        isOver ? '#ff6961' : '#d4af37'
                      }, inset ${isRightEdge ? '-2px' : '0px'} ${
                        isBottomEdge ? '-2px' : '0px'
                      } 0 0 ${isOver ? '#ff6961' : '#d4af37'}`
                    : 'inset 2px 2px 0 rgba(255,255,255,0.06), inset -2px -2px 0 rgba(0,0,0,0.65)',
                }}
                aria-label={`${r + 1}행 ${c + 1}열 ${val === 0 ? '빈칸' : val}`}
              >
                {val === 0 ? (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-white/[0.08]"
                  />
                ) : (
                  <span>{val}</span>
                )}
              </button>
            );
          })
        )}
      </div>

      {/* Subtle Pixel Corner Legend */}
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#8e8e93]">
        <span>빈칸 = 0 · 10 초과 칸 제외</span>
        <span className="font-mono-tabular text-[#d4af37]/80">4×4 PIXEL GRID</span>
      </div>
    </div>
  );
};
