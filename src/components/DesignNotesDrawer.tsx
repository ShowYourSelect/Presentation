import { useState } from 'react';
import { X, Check, Copy } from 'lucide-react';
import { SlideMeta } from '../types/slides';

interface DesignNotesDrawerProps {
  isOpen: boolean;
  slide: SlideMeta;
  onClose: () => void;
}

export function DesignNotesDrawer({ isOpen, slide, onClose }: DesignNotesDrawerProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1400);
  };

  return (
    <aside
      className="fixed top-0 right-0 bottom-0 w-full max-w-[400px] z-40 bg-[#111114] border-l border-white/15 text-[#F5F5F2] flex flex-col justify-between shadow-2xl"
      aria-label="Разбор визуального кода слайда"
    >
      <div className="p-6 overflow-y-auto space-y-6">
        <div className="flex items-start justify-between border-b border-white/10 pb-4">
          <div>
            <div className="font-mono-code text-xs text-[#E63B2E] tabular-nums">
              СЛАЙД {slide.code} / 12
            </div>
            <h3 className="font-unbounded font-bold text-lg text-white mt-1">
              {slide.styleName}
            </h3>
            <p className="font-manrope text-xs text-neutral-400 mt-1">
              {slide.eraOrSchool}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Закрыть разбор стиля"
            className="p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Palette Swatches */}
        <div>
          <div className="font-mono-code text-[11px] text-neutral-400 uppercase mb-2.5">
            Палитра 60–30–10 (нажмите для копирования)
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {slide.palette.map((hex) => (
              <button
                key={hex}
                onClick={() => copyHex(hex)}
                className="border border-white/15 hover:border-white/40 p-2.5 text-left transition-colors cursor-pointer bg-[#18181C]"
              >
                <div
                  className="w-full h-8 border border-white/10 mb-2"
                  style={{ backgroundColor: hex }}
                />
                <div className="flex items-center justify-between font-mono-code text-[11px] text-neutral-200">
                  <span>{hex}</span>
                  {copiedHex === hex ? (
                    <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3 h-3 opacity-45" aria-hidden="true" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 font-manrope text-sm">
          <div className="border-t border-white/10 pt-4">
            <div className="font-mono-code text-[11px] text-neutral-400 uppercase mb-1">
              Шрифтовая пара
            </div>
            <div className="font-semibold text-white">{slide.fontPair}</div>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="font-mono-code text-[11px] text-neutral-400 uppercase mb-1">
              Для каких презентаций
            </div>
            <p className="text-neutral-300 leading-relaxed">{slide.bestFor}</p>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="font-mono-code text-[11px] text-neutral-400 uppercase mb-1">
              Почему это работает
            </div>
            <p className="text-neutral-300 leading-relaxed">{slide.whyItWorks}</p>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="font-mono-code text-[11px] text-[#E63B2E] uppercase mb-1">
              Отличие от шаблонов Gamma / AI
            </div>
            <p className="text-neutral-300 leading-relaxed">{slide.gammaComparison}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-white/10 text-[11px] font-mono-code text-neutral-500">
        Горячие клавиши: ← → навигация · G обзор · N разбор · F экран
      </div>
    </aside>
  );
}
