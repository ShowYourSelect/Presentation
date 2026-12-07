import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SLIDES_META } from './data/slidesData';
import { SlideRenderer } from './components/SlideRenderer';
import { OverviewModal } from './components/OverviewModal';
import { DesignNotesDrawer } from './components/DesignNotesDrawer';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageContainerRef = useRef<HTMLDivElement>(null);
  const appRootRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const totalSlides = SLIDES_META.length;
  const currentSlide = SLIDES_META[currentIndex];

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
      if (clamped === currentIndex) return;
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
    },
    [currentIndex, totalSlides]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, totalSlides]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      appRootRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Measure available stage box and compute exact 1280x720 scale factor
  useEffect(() => {
    const el = stageContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      const padX = isFullscreen ? 16 : 32;
      const padY = isFullscreen ? 16 : 24;
      const availW = Math.max(240, rect.width - padX);
      const availH = Math.max(135, rect.height - padY);
      const nextScale = Math.min(availW / 1280, availH / 720);
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    window.addEventListener('resize', updateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [isFullscreen, isNotesOpen]);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOverviewOpen) return;
      const target = e.target as HTMLElement | null;
      const isInteractiveTarget =
        target && (target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');

      if (e.key === 'ArrowRight' || (e.key === ' ' && !isInteractiveTarget)) {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'g' || e.key === 'G' || e.key === 'п' || e.key === 'П') {
        setIsOverviewOpen((v) => !v);
      } else if (e.key === 'n' || e.key === 'N' || e.key === 'т' || e.key === 'Т') {
        setIsNotesOpen((v) => !v);
      } else if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isOverviewOpen, toggleFullscreen]);

  return (
    <div
      ref={appRootRef}
      className="h-screen w-screen bg-[#0B0B0D] text-[#F5F5F2] flex flex-col overflow-hidden select-none"
    >
      {/* Top Bar — Strict 3-zone contract */}
      <header className="h-14 border-b border-white/10 px-6 flex items-center justify-between gap-8 shrink-0 bg-[#0B0B0D] z-30">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => goToSlide(0)}
          className="font-unbounded font-bold text-sm tracking-tight text-white hover:text-[#E63B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Визуальный код
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-manrope font-medium text-neutral-400">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Назад
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === totalSlides - 1}
            className="hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Вперёд
          </button>
          <button
            onClick={() => setIsOverviewOpen(true)}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Все 12 стилей
          </button>
          <button
            onClick={() => setIsNotesOpen((v) => !v)}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isNotesOpen ? 'text-[#E63B2E]' : 'hover:text-white'
            }`}
          >
            ДНК стиля
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-manrope font-semibold bg-white text-[#0B0B0D] hover:bg-[#E63B2E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Обычный вид</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Полный экран</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Presentation Stage */}
      <main
        ref={stageContainerRef}
        className={`flex-1 relative flex items-center justify-center overflow-hidden bg-[#070709] transition-all ${
          isNotesOpen ? 'lg:pr-[400px]' : ''
        }`}
      >
        <div
          className="relative shadow-[0_32px_90px_rgba(0,0,0,0.75)] ring-1 ring-white/10"
          style={{
            width: `${1280 * scale}px`,
            height: `${720 * scale}px`,
          }}
        >
          <div
            className="w-[1280px] h-[720px] origin-top-left overflow-hidden"
            style={{ transform: `scale(${scale})` }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: direction * 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -24 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-[1280px] h-[720px]"
              >
                <SlideRenderer
                  index={currentIndex}
                  onNext={handleNext}
                  onSelectSlide={goToSlide}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Bottom Slide Strip & Progress Hairline */}
      <footer className="h-12 border-t border-white/10 px-6 flex items-center justify-between gap-4 shrink-0 bg-[#0B0B0D] relative z-30">
        {/* Top 2px progress bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10">
          <div
            className="h-full bg-[#E63B2E] transition-all duration-200"
            style={{ width: `${((currentIndex + 1) / totalSlides) * 100}%` }}
          />
        </div>

        {/* Clean unboxed slide metadata */}
        <div className="flex items-center gap-2.5 text-xs font-manrope min-w-0">
          <span className="font-mono-code font-semibold text-white tabular-nums shrink-0">
            {currentSlide.code} / {totalSlides}
          </span>
          <span className="text-neutral-600" aria-hidden="true">·</span>
          <span className="font-medium text-neutral-200 truncate">
            {currentSlide.styleName}
          </span>
          <span className="hidden sm:inline text-neutral-600" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-neutral-400 truncate">
            {currentSlide.eraOrSchool}
          </span>
        </div>

        {/* Prev / Slide Dots / Next Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsOverviewOpen(true)}
            className="md:hidden px-2.5 py-1.5 text-xs font-manrope text-neutral-300 hover:text-white border border-white/15 cursor-pointer whitespace-nowrap"
          >
            Стили
          </button>
          <button
            onClick={() => setIsNotesOpen((v) => !v)}
            className="md:hidden px-2.5 py-1.5 text-xs font-manrope text-neutral-300 hover:text-white border border-white/15 cursor-pointer whitespace-nowrap"
          >
            ДНК
          </button>

          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Предыдущий слайд"
            className="p-2 text-neutral-300 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="hidden lg:flex items-center gap-1.5 px-1">
            {SLIDES_META.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => goToSlide(idx)}
                aria-label={`Слайд ${s.code}: ${s.styleName}`}
                title={`${s.code} · ${s.styleName}`}
                className={`h-1.5 transition-all cursor-pointer ${
                  idx === currentIndex
                    ? 'w-6 bg-[#E63B2E]'
                    : 'w-2 bg-white/20 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === totalSlides - 1}
            aria-label="Следующий слайд"
            className="p-2 text-neutral-300 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <OverviewModal
        isOpen={isOverviewOpen}
        currentIndex={currentIndex}
        onClose={() => setIsOverviewOpen(false)}
        onSelect={goToSlide}
      />
      <DesignNotesDrawer
        isOpen={isNotesOpen}
        slide={currentSlide}
        onClose={() => setIsNotesOpen(false)}
      />
    </div>
  );
}
