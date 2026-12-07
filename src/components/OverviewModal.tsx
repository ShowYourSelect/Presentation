import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { SLIDES_META } from '../data/slidesData';
import { SlideRenderer } from './SlideRenderer';

interface OverviewModalProps {
  isOpen: boolean;
  currentIndex: number;
  onClose: () => void;
  onSelect: (index: number) => void;
}

function ScaledThumbnail({ index }: { index: number }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [thumbScale, setThumbScale] = useState(0.24);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setThumbScale(w / 1280);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="relative w-full aspect-video overflow-hidden bg-black">
      <div
        className="w-[1280px] h-[720px] origin-top-left pointer-events-none select-none"
        style={{ transform: `scale(${thumbScale})` }}
      >
        <SlideRenderer index={index} onNext={() => {}} onSelectSlide={() => {}} />
      </div>
    </div>
  );
}

export function OverviewModal({
  isOpen,
  currentIndex,
  onClose,
  onSelect,
}: OverviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#070709]/95 backdrop-blur-md flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Обзор всех 12 стилей презентации"
    >
      <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 shrink-0">
        <div>
          <h2 className="font-unbounded font-bold text-lg text-white">
            Все 12 визуальных стилей
          </h2>
          <p className="font-manrope text-xs text-neutral-400 mt-0.5">
            Выберите любой слайд для мгновенного перехода · Esc для закрытия
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Закрыть обзор"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-manrope font-medium text-neutral-200 hover:text-white border border-white/15 hover:border-white/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          <span>Закрыть</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SLIDES_META.map((slide, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={slide.id}
                onClick={() => {
                  onSelect(idx);
                  onClose();
                }}
                className={`group text-left transition-all cursor-pointer flex flex-col border ${
                  isCurrent
                    ? 'border-[#E63B2E] bg-[#16161A]'
                    : 'border-white/10 bg-[#111114] hover:border-white/40'
                }`}
              >
                <ScaledThumbnail index={idx} />

                <div className="p-3.5 space-y-1.5 border-t border-white/10">
                  <div className="flex items-center justify-between text-[11px] font-mono-code text-neutral-400">
                    <span className="tabular-nums">{slide.code} / 12</span>
                    <div className="flex items-center gap-1">
                      {slide.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-2.5 h-2.5 inline-block border border-white/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="font-manrope font-semibold text-sm text-white group-hover:text-[#E63B2E] transition-colors truncate">
                    {slide.styleName}
                  </div>
                  <div className="font-manrope text-xs text-neutral-400 truncate">
                    {slide.eraOrSchool}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
