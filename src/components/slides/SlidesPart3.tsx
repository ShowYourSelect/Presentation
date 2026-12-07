import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SlideImage } from '../SlideImage';
import { SLIDES_META } from '../../data/slidesData';
import organicCeramicImg from '../../assets/images/organic_ceramic_moss_1796661879152.jpg';

/* ============================================================================
   SLIDE 09: ИНЖЕНЕРНЫЙ ЧЕРТЁЖ (Technical Blueprint)
   Palette: #0D1B2A (Blueprint Slate) / #E2E8F0 (White Chalk) / #7DD3FC (Cyan Line)
============================================================================ */
export function Slide09() {
  return (
    <div className="w-[1280px] h-[720px] bg-[#0D1B2A] bg-blueprint-grid text-[#E2E8F0] relative overflow-hidden flex flex-col justify-between p-12">
      {/* Top schematic header */}
      <div className="flex items-center justify-between border-b border-[#7DD3FC]/35 pb-3 font-mono-code text-xs text-[#7DD3FC]">
        <span>09 · ТЕХНИЧЕСКИЙ ЧЕРТЁЖ СЛАЙДА</span>
        <span className="tabular-nums">МАСШТАБ 16:9 · 1280 × 720 PX</span>
      </div>

      {/* Blueprint Layout: Left wireframe anatomy + Right specs */}
      <div className="grid grid-cols-12 gap-8 flex-1 py-6 items-center min-h-0">
        {/* Left: Live Wireframe Schematic of a High-Converting Slide */}
        <div className="col-span-7 h-full max-h-[490px] border border-[#7DD3FC]/50 bg-[#0A1522]/85 p-6 flex flex-col justify-between relative">
          {/* Corner crosshairs */}
          <span className="absolute -top-2 -left-2 font-mono-code text-xs text-[#7DD3FC]">+</span>
          <span className="absolute -top-2 -right-2 font-mono-code text-xs text-[#7DD3FC]">+</span>
          <span className="absolute -bottom-2 -left-2 font-mono-code text-xs text-[#7DD3FC]">+</span>
          <span className="absolute -bottom-2 -right-2 font-mono-code text-xs text-[#7DD3FC]">+</span>

          <div className="flex items-center justify-between font-mono-code text-[11px] text-[#7DD3FC]">
            <span>СХЕМА 01: АНАТОМИЯ КАДРА</span>
            <span>ОТСТУПЫ ≥ 48 PX</span>
          </div>

          {/* Wireframe Zones */}
          <div className="grid grid-cols-12 gap-4 flex-1 my-4">
            {/* 60% Neutral Zone */}
            <div className="col-span-7 border border-dashed border-[#7DD3FC]/45 p-4 flex flex-col justify-between">
              <div className="font-mono-code text-[11px] text-[#7DD3FC]">
                60% · НЕЙТРАЛЬНОЕ ПРОСТРАНСТВО
              </div>
              <div className="space-y-2">
                <div className="h-7 w-4/5 border border-[#E2E8F0]/60 flex items-center px-2 font-mono-code text-[11px]">
                  ЗАГОЛОВОК (КЛИР-ИЕРАРХИЯ)
                </div>
                <div className="h-4 w-3/5 border border-[#E2E8F0]/30 flex items-center px-2 font-mono-code text-[10px] text-[#94A3B8]">
                  ПОДЗАГОЛОВОК ≤ 12 СЛОВ
                </div>
              </div>
              <div className="w-36 h-9 border-2 border-[#7DD3FC] bg-[#7DD3FC]/15 flex items-center justify-center font-mono-code text-[11px] text-[#7DD3FC] font-semibold">
                10% · ФОКУС-АКЦЕНТ
              </div>
            </div>

            {/* 30% Structural Zone */}
            <div className="col-span-5 border border-[#7DD3FC]/50 bg-[#7DD3FC]/5 p-4 flex flex-col justify-between">
              <div className="font-mono-code text-[11px] text-[#7DD3FC]">
                30% · СТРУКТУРНЫЙ МЕДИА-БЛОК
              </div>
              <div className="flex-1 my-3 border border-[#7DD3FC]/30 flex items-center justify-center">
                <svg viewBox="0 0 120 80" className="w-28 h-20 text-[#7DD3FC]/70">
                  <line x1="0" y1="80" x2="120" y2="0" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="0" y1="0" x2="120" y2="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="60" cy="40" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="font-mono-code text-[10px] text-[#94A3B8]">
                ЕДИНСТВЕННЫЙ ДОМИНАНТНЫЙ ЯКОРЬ
              </div>
            </div>
          </div>

          <div className="font-mono-code text-[11px] text-[#94A3B8] flex justify-between">
            <span>СЕТКА: 12 КОЛОНОК · GAP 24 PX</span>
            <span>КОНТРАСТ: WCAG AA ≥ 4.5:1</span>
          </div>
        </div>

        {/* Right: Engineering narrative */}
        <div className="col-span-5 flex flex-col justify-between h-full py-2">
          <div className="space-y-4">
            <h2 className="font-manrope font-bold text-[38px] leading-[1.1] text-white [text-wrap:balance]">
              Точность конструкции вместо декора
            </h2>
            <p className="font-manrope text-[15.5px] leading-relaxed text-[#CBD5E1]">
              Стиль инженерного чертежа превращает любой сложный разбор в&nbsp;понятную схему. Идеален для технической архитектуры, R&amp;D и&nbsp;стандартов качества.
            </p>
          </div>

          <div className="divide-y divide-[#7DD3FC]/20 border-y border-[#7DD3FC]/20 font-mono-code text-xs">
            <div className="py-3.5 flex justify-between">
              <span className="text-[#7DD3FC]">01. Баланс цвета</span>
              <span className="tabular-nums">60% / 30% / 10%</span>
            </div>
            <div className="py-3.5 flex justify-between">
              <span className="text-[#7DD3FC]">02. Шрифтовая пара</span>
              <span>JetBrains Mono + Manrope</span>
            </div>
            <div className="py-3.5 flex justify-between">
              <span className="text-[#7DD3FC]">03. Линии вместо теней</span>
              <span>1px solid rgba(125,211,252,0.3)</span>
            </div>
            <div className="py-3.5 flex justify-between">
              <span className="text-[#7DD3FC]">04. Запрещено</span>
              <span>Скруглённый неон и градиенты</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#7DD3FC]/35 pt-3 font-mono-code text-[11px] text-[#7DD3FC]/80">
        <span>Blueprint #0D1B2A · Миллиметровая сетка · Табличные цифры</span>
        <span className="tabular-nums">09 / 12</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 10: ОРГАНИЧЕСКИЙ БИОМОРФИЗМ (Earth & Quiet Nature)
   Palette: #E8E4DC (Warm Clay) / #1B3B2B (Deep Moss) / #B85032 (Terracotta)
============================================================================ */
export function Slide10() {
  return (
    <div className="w-[1280px] h-[720px] bg-[#E8E4DC] text-[#1B3B2B] relative overflow-hidden flex flex-col justify-between p-14">
      {/* Subtle organic botanical SVG arc in background corner */}
      <svg
        viewBox="0 0 400 400"
        className="absolute -bottom-24 -left-24 w-[420px] h-[420px] text-[#1B3B2B]/[0.06] pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M40,360 C60,180 180,80 360,40 C320,220 220,320 40,360 Z"
          fill="currentColor"
        />
      </svg>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between text-xs font-manrope text-[#5A5448]">
        <span>10 · Органический биоморфизм</span>
        <span>Тёплая природная палитра</span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 grid grid-cols-12 gap-12 items-center flex-1 py-4 min-h-0">
        <div className="col-span-6 space-y-6">
          <div className="text-xs font-manrope font-semibold uppercase tracking-widest text-[#B85032]">
            Эмоциональная экология слайда
          </div>

          <h2 className="font-cormorant font-semibold text-[50px] leading-[1.06] text-[#1B3B2B] [text-wrap:balance]">
            Когда аудитории нужна теплота, а&nbsp;не&nbsp;холодный техно-глянец
          </h2>

          <p className="font-lora text-[16.5px] leading-[1.7] text-[#3B4239]">
            Натуральные оттенки глины, известняка и мха мгновенно снижают напряжение. Такой стиль побеждает в проектах о здоровье, экологии, архитектуре, образовании и заботе о человеке.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-3">
            <div className="border-t border-[#1B3B2B]/25 pt-3">
              <div className="w-5 h-5 rounded-full bg-[#1B3B2B] mb-2" />
              <div className="font-manrope text-xs font-semibold">Глубокий мох</div>
              <div className="font-mono-code text-[11px] text-[#666053]">#1B3B2B</div>
            </div>
            <div className="border-t border-[#1B3B2B]/25 pt-3">
              <div className="w-5 h-5 rounded-full bg-[#B85032] mb-2" />
              <div className="font-manrope text-xs font-semibold">Терракота</div>
              <div className="font-mono-code text-[11px] text-[#666053]">#B85032</div>
            </div>
            <div className="border-t border-[#1B3B2B]/25 pt-3">
              <div className="w-5 h-5 rounded-full bg-[#D8D1C5] border border-[#1B3B2B]/20 mb-2" />
              <div className="font-manrope text-xs font-semibold">Известняк</div>
              <div className="font-mono-code text-[11px] text-[#666053]">#E8E4DC</div>
            </div>
          </div>
        </div>

        {/* Right: Organic soft-radius editorial still life */}
        <div className="col-span-6 h-full max-h-[480px] flex flex-col justify-center">
          <div className="w-full h-full rounded-[32px] overflow-hidden shadow-[0_20px_50px_-15px_rgba(27,59,43,0.18)]">
            <SlideImage
              src={organicCeramicImg}
              alt="Глиняная керамика ручной работы и живой мох на тёплом известняке"
              className="w-full h-full object-cover"
              fallbackTitle="Керамика и природный мох"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-xs font-manrope text-[#666053] border-t border-[#1B3B2B]/15 pt-3">
        <span>Cormorant Garamond + Lora · Мягкие органические скругления</span>
        <span className="tabular-nums">10 / 12</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 11: ИНТЕРАКТИВНАЯ МАТРИЦА ВЫБОРА (Modernist Decision Studio)
   Palette: #F8F8F6 (Studio White) / #09090B (Obsidian) / #EA580C (Orange)
============================================================================ */
interface GoalScenario {
  id: string;
  goal: string;
  recommendedStyle: string;
  slideRef: number;
  palette: [string, string, string];
  fontPair: string;
  layoutFormula: string;
  avoid: string;
}

const SCENARIOS: GoalScenario[] = [
  {
    id: 'pitch',
    goal: 'Питч стартапа инвесторам',
    recommendedStyle: 'Кинетический бенто-дашборд',
    slideRef: 7,
    palette: ['#121316', '#F4F4F6', '#C4F042'],
    fontPair: 'Manrope + JetBrains Mono',
    layoutFormula: '1 главная метрика (50% площади) + 3 модульных блока доказательств',
    avoid: 'Не прячьте ключевые цифры внутри длинных абзацев и одинаковых карточек.',
  },
  {
    id: 'launch',
    goal: 'Запуск нового продукта',
    recommendedStyle: 'Кинематографический нуар или Оптика',
    slideRef: 3,
    palette: ['#0B0B0D', '#F3EFEA', '#D99B52'],
    fontPair: 'Playfair Display + Manrope',
    layoutFormula: 'Широкоформатный кадр 2.39:1 + короткий эмоциональный заголовок',
    avoid: 'Не перегружайте сцену списком из 8 характеристик на одном экране.',
  },
  {
    id: 'creative',
    goal: 'Креатив, культура, идеи',
    recommendedStyle: 'Тактильный ризограф / Необрутализм',
    slideRef: 5,
    palette: ['#F5EFE6', '#1E2A78', '#FF5C4D'],
    fontPair: 'Unbounded + Manrope',
    layoutFormula: 'Смелая асимметрия, бумажное зерно и 2 контрастные краски',
    avoid: 'Избегайте стерильного корпоративного синего и стоковых 3D-иконок.',
  },
  {
    id: 'data',
    goal: 'Аналитика и стратегия',
    recommendedStyle: 'Швейцарская сетка / Broadsheet',
    slideRef: 4,
    palette: ['#FFFFFF', '#111111', '#0047AB'],
    fontPair: 'Oswald + JetBrains Mono',
    layoutFormula: 'Чёткая 12-колонная сетка, табличные цифры и чистые графики без 3D',
    avoid: 'Никаких декоративных теней и 3D-диаграмм — они искажают точность.',
  },
  {
    id: 'luxury',
    goal: 'Премиум-бренд и архитектура',
    recommendedStyle: 'Архитектурный минимализм (Japandi)',
    slideRef: 2,
    palette: ['#ECE8E1', '#201E1B', '#7A6F63'],
    fontPair: 'Cormorant Garamond + Manrope',
    layoutFormula: '60% воздуха + одна крупная фотография + одна честная фраза',
    avoid: 'Не бойтесь пустого пространства — в люкс-сегменте пустота равна статусу.',
  },
];

export function Slide11({ onSelectSlide }: { onSelectSlide?: (idx: number) => void }) {
  const [selectedId, setSelectedId] = useState('pitch');
  const active = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  return (
    <div className="w-[1280px] h-[720px] bg-[#F8F8F6] text-[#09090B] relative overflow-hidden flex flex-col justify-between p-12">
      {/* Header */}
      <div className="flex items-end justify-between border-b border-[#09090B]/15 pb-5">
        <div>
          <div className="text-xs font-mono-code text-[#EA580C] font-semibold mb-1">
            11 · МОДЕРНИСТСКАЯ СТУДИЯ РЕШЕНИЙ
          </div>
          <h2 className="font-unbounded font-bold text-[36px] leading-tight tracking-tight">
            Выберите задачу — получите формулу стиля
          </h2>
        </div>
        <span className="text-xs font-manrope text-[#52525B]">
          Интерактивный подбор прямо на слайде
        </span>
      </div>

      {/* Main Split: Left Scenario Buttons, Right Live Formula Card */}
      <div className="grid grid-cols-12 gap-8 flex-1 py-7 min-h-0">
        {/* Left: 5 Goals */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          {SCENARIOS.map((item, idx) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left px-5 py-4 border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#09090B] text-[#F8F8F6] border-[#09090B]'
                    : 'bg-white text-[#09090B] border-[#E4E4E7] hover:border-[#09090B]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`font-mono-code text-xs tabular-nums ${isSelected ? 'text-[#EA580C]' : 'text-[#71717A]'}`}>
                    0{idx + 1}
                  </span>
                  <span className="font-manrope font-semibold text-[16px]">{item.goal}</span>
                </div>
                <span className="font-mono-code text-xs opacity-60">→</span>
              </button>
            );
          })}
        </div>

        {/* Right: Studio Spec Card */}
        <div className="col-span-7 bg-white border border-[#09090B] p-8 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code text-[#EA580C] font-semibold">
                РЕКОМЕНДУЕМЫЙ СТИЛЬ
              </span>
              {onSelectSlide && (
                <button
                  onClick={() => onSelectSlide(active.slideRef)}
                  className="text-xs font-manrope font-semibold text-[#09090B] underline underline-offset-4 hover:text-[#EA580C] cursor-pointer"
                >
                  Открыть пример в колоде →
                </button>
              )}
            </div>

            <h3 className="font-unbounded font-bold text-[30px] leading-tight text-[#09090B]">
              {active.recommendedStyle}
            </h3>

            <div className="grid grid-cols-2 gap-6 pt-2 border-t border-[#E4E4E7]">
              <div>
                <div className="text-xs font-mono-code text-[#71717A] mb-2">ПАЛИТРА 60–30–10</div>
                <div className="flex items-center gap-3">
                  {active.palette.map((hex) => (
                    <div key={hex} className="flex items-center gap-1.5">
                      <span
                        className="w-6 h-6 border border-black/15 inline-block"
                        style={{ backgroundColor: hex }}
                      />
                      <span className="font-mono-code text-xs">{hex}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-mono-code text-[#71717A] mb-2">ШРИФТОВАЯ ПАРА</div>
                <div className="font-manrope font-semibold text-[15px]">{active.fontPair}</div>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs font-mono-code text-[#71717A] mb-1">АРХИТЕКТУРА КАДРА</div>
              <p className="font-manrope text-[15px] text-[#27272A] leading-relaxed">
                {active.layoutFormula}
              </p>
            </div>
          </div>

          <div className="bg-[#FFF7ED] border border-[#FDBA74] p-4 flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-mono-code text-[#C2410C] font-semibold mb-1">
                ЧЕГО ИЗБЕГАТЬ
              </div>
              <p className="font-manrope text-[14px] text-[#431407]">{active.avoid}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#09090B]/15 pt-3 text-xs font-mono-code text-[#71717A]">
        <span>Unbounded + Manrope · Студийный контраст #F8F8F6 / #09090B / #EA580C</span>
        <span className="tabular-nums">11 / 12</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 12: АВАНГАРДНЫЙ ТИПОГРАФИЧЕСКИЙ ФИНАЛ (Monochrome Kinetic Stage)
   Palette: #050505 (Pure Black) / #FAF9F6 (Ivory) / #E63B2E (Vermilion)
============================================================================ */
export function Slide12({ onSelectSlide }: { onSelectSlide?: (idx: number) => void }) {
  return (
    <div className="w-[1280px] h-[720px] bg-[#050505] text-[#FAF9F6] relative overflow-hidden flex flex-col justify-between p-14">
      {/* Top minimal line */}
      <div className="flex items-center justify-between text-xs font-mono-code text-[#737373]">
        <span>12 · ФИНАЛ КОЛЛЕКЦИИ</span>
        <span>12 СЛАЙДОВ · 12 РАЗНЫХ ВИЗУАЛЬНЫХ МИРОВ</span>
      </div>

      {/* Center Kinetic Statement */}
      <div className="my-auto space-y-7 max-w-[1040px]">
        <div className="w-16 h-[2px] bg-[#E63B2E]" />

        <h2 className="font-unbounded font-extrabold text-[48px] leading-[1.08] tracking-tight text-[#FAF9F6] [text-wrap:balance]">
          Стиль — это не украшение слайда. Это{' '}
          <span className="font-playfair italic font-medium text-[#E63B2E]">оптика</span>, через
          которую зал слышит вашу мысль.
        </h2>

        <p className="font-manrope text-[18px] leading-relaxed text-[#A3A3A3] max-w-[680px]">
          Выбирайте визуальный язык осознанно под задачу и аудиторию — и каждая ваша презентация будет работать без единого шаблонного клише.
        </p>

        <div className="pt-2 flex items-center gap-4">
          {onSelectSlide && (
            <button
              onClick={() => onSelectSlide(0)}
              className="inline-flex items-center gap-2.5 bg-[#FAF9F6] text-[#050505] hover:bg-[#E63B2E] hover:text-white transition-colors px-6 py-3 text-sm font-manrope font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Вернуться к первому слайду</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive quick-jump 12-style mosaic strip */}
      <div className="space-y-3">
        <div className="text-[11px] font-mono-code text-[#737373]">
          БЫСТРЫЙ ПЕРЕХОД К ЛЮБОМУ СТИЛЮ КОЛЛЕКЦИИ
        </div>
        <div className="grid grid-cols-12 gap-2">
          {SLIDES_META.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => onSelectSlide?.(idx)}
              title={`${slide.code} — ${slide.styleName}`}
              className="group border border-white/15 hover:border-white/60 p-2.5 text-left transition-all cursor-pointer bg-[#0E0E10]"
            >
              <div className="flex items-center gap-1 mb-2">
                {slide.palette.map((hex) => (
                  <span
                    key={hex}
                    className="w-2.5 h-2.5 inline-block border border-white/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="font-mono-code text-[10px] text-[#737373] group-hover:text-white tabular-nums">
                {slide.code}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
