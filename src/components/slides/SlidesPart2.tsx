import { useState } from 'react';
import { SlideImage } from '../SlideImage';
import risographCraftImg from '../../assets/images/risograph_paper_craft_1796661878529.jpg';
import opticalPrismImg from '../../assets/images/optical_prism_studio_1796661878955.jpg';

/* ============================================================================
   SLIDE 05: ШВЕЙЦАРСКАЯ ИНФОГРАФИКА (Bauhaus Modular Data)
   Palette: #FFFFFF (Pure White) / #111111 (Carbon) / #0047AB (Cobalt) / #F2B705 (Ochre)
============================================================================ */
interface StyleNode {
  id: string;
  name: string;
  speed: number; // X: Скорость считывания (0..100)
  emotion: number; // Y: Эмоциональный отклик (0..100)
  color: string;
  verdict: string;
}

const STYLE_NODES: StyleNode[] = [
  {
    id: 'gamma',
    name: 'Шаблоны Gamma / AI-карточки',
    speed: 38,
    emotion: 22,
    color: '#9CA3AF',
    verdict: 'Высокий визуальный шум и мгновенное узнавание «конвейера» снижают доверие.',
  },
  {
    id: 'swiss',
    name: 'Швейцарская сетка',
    speed: 92,
    emotion: 68,
    color: '#0047AB',
    verdict: 'Эталон для аналитики: взгляд считывает структуру за 1,5 секунды.',
  },
  {
    id: 'noir',
    name: 'Кинематографический нуар',
    speed: 74,
    emotion: 94,
    color: '#111111',
    verdict: 'Максимальный эмоциональный якорь для сцены и презентации продукта.',
  },
  {
    id: 'riso',
    name: 'Тактильный ризограф',
    speed: 66,
    emotion: 86,
    color: '#E63B2E',
    verdict: 'Запоминаемость за счёт живой фактуры и смелых цветовых пар.',
  },
  {
    id: 'bento',
    name: 'Кинетический бенто',
    speed: 88,
    emotion: 76,
    color: '#F2B705',
    verdict: 'Оптимальный баланс плотных продуктовых фактов и лёгкой навигации.',
  },
];

export function Slide05() {
  const [selectedId, setSelectedId] = useState<string>('swiss');
  const activeNode = STYLE_NODES.find((n) => n.id === selectedId) || STYLE_NODES[1];

  return (
    <div className="w-[1280px] h-[720px] bg-white text-[#111111] relative overflow-hidden flex flex-col justify-between p-12">
      {/* Header grid */}
      <div className="grid grid-cols-12 gap-6 border-b-2 border-[#111111] pb-4 items-end">
        <div className="col-span-8">
          <div className="text-xs font-mono-code uppercase tracking-wider text-[#0047AB] mb-1">
            05 · Интернациональный типографический стиль (Баухаус)
          </div>
          <h2 className="font-oswald font-bold text-[42px] leading-none uppercase tracking-tight">
            Скорость считывания против шаблонов
          </h2>
        </div>
        <div className="col-span-4 text-right font-mono-code text-xs text-[#555555]">
          Кликните по точке на графике для разбора
        </div>
      </div>

      {/* Main precision chart + Bauhaus blocks */}
      <div className="grid grid-cols-12 gap-8 flex-1 py-6 min-h-0">
        {/* Left: Interactive SVG Quadrant Chart */}
        <div className="col-span-7 border border-[#111111] p-6 flex flex-col justify-between bg-[#FAFAFA]">
          <div className="flex items-center justify-between text-xs font-mono-code">
            <span>МАТРИЦА ВОСПРИЯТИЯ (НАЖМИТЕ УЗЕЛ)</span>
            <span className="tabular-nums">N = 5 ПОДХОДОВ</span>
          </div>

          <div className="relative flex-1 my-3 flex items-center justify-center">
            <svg viewBox="0 0 560 320" className="w-full h-full max-h-[340px]" role="img" aria-label="График сравнения стилей презентации">
              {/* Grid lines */}
              {[64, 128, 192, 256].map((y) => (
                <line key={y} x1="48" y1={y} x2="536" y2={y} stroke="#E5E7EB" strokeWidth="1" />
              ))}
              {[145, 242, 340, 438].map((x) => (
                <line key={x} x1={x} y1="20" x2={x} y2="280" stroke="#E5E7EB" strokeWidth="1" />
              ))}

              {/* Axes */}
              <line x1="48" y1="280" x2="536" y2="280" stroke="#111111" strokeWidth="2" />
              <line x1="48" y1="20" x2="48" y2="280" stroke="#111111" strokeWidth="2" />

              {/* Quadrant highlight zone */}
              <rect x="340" y="20" width="196" height="130" fill="#0047AB" fillOpacity="0.06" />
              <text x="528" y="38" textAnchor="end" fontSize="10" fill="#0047AB" fontFamily="JetBrains Mono, monospace">
                ЗОНА ВАУ-ЭФФЕКТА
              </text>

              {/* Axis Labels */}
              <text x="292" y="306" textAnchor="middle" fontSize="11" fill="#111111" fontFamily="JetBrains Mono, monospace">
                СКОРОСТЬ СЧИТЫВАНИЯ (%) →
              </text>
              <text
                x="18"
                y="150"
                textAnchor="middle"
                fontSize="11"
                fill="#111111"
                fontFamily="JetBrains Mono, monospace"
                transform="rotate(-90 18 150)"
              >
                ЭМОЦИЯ И ЗАПОМИНАЕМОСТЬ (%) →
              </text>

              {/* Plot Nodes */}
              {STYLE_NODES.map((node) => {
                const cx = 48 + (node.speed / 100) * 488;
                const cy = 280 - (node.emotion / 100) * 260;
                const isSelected = node.id === activeNode.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle cx={cx} cy={cy} r="18" fill="none" stroke={node.color} strokeWidth="2" strokeDasharray="3 3" />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 10 : 7}
                      fill={node.color}
                      stroke="#111111"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y={cy - 15}
                      textAnchor={node.speed > 80 ? 'end' : 'middle'}
                      fontSize="11"
                      fontWeight={isSelected ? '700' : '500'}
                      fill="#111111"
                      fontFamily="Manrope, sans-serif"
                    >
                      {node.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right: Bauhaus color blocks + Active readout */}
        <div className="col-span-5 flex flex-col justify-between gap-5">
          <div className="border-2 border-[#111111] p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono-code text-[#555555] mb-3">
                <span>ВЫБРАННЫЙ СТИЛЬ</span>
                <span className="tabular-nums">ID: {activeNode.id.toUpperCase()}</span>
              </div>
              <h3 className="font-oswald font-bold text-3xl uppercase leading-tight mb-4">
                {activeNode.name}
              </h3>
              <p className="font-manrope text-[15px] leading-relaxed text-[#222222]">
                {activeNode.verdict}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#111111]/20 mt-4">
              <div className="bg-[#0047AB] text-white p-4">
                <div className="font-mono-code text-xs opacity-80">Считывание</div>
                <div className="font-oswald font-bold text-4xl tabular-nums mt-1">
                  {activeNode.speed}%
                </div>
              </div>
              <div className="bg-[#F2B705] text-[#111111] p-4">
                <div className="font-mono-code text-xs opacity-80">Запоминаемость</div>
                <div className="font-oswald font-bold text-4xl tabular-nums mt-1">
                  {activeNode.emotion}%
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="h-3 bg-[#0047AB]" />
            <div className="h-3 bg-[#F2B705]" />
            <div className="h-3 bg-[#111111]" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#111111] pt-3 text-xs font-mono-code text-[#444444]">
        <span>Oswald + JetBrains Mono · Локальные цвета без градиентов</span>
        <span className="tabular-nums">05 / 12</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 06: ТАКТИЛЬНЫЙ РИЗОГРАФ (Indie Zine & Overprint)
   Palette: #F5EFE6 (Cotton) / #1E2A78 (Indigo) / #FF5C4D (Fluorescent Coral)
============================================================================ */
export function Slide06() {
  return (
    <div className="w-[1280px] h-[720px] bg-[#F5EFE6] text-[#1E2A78] relative overflow-hidden flex flex-col justify-between p-12">
      {/* Subtle halftone dot layer */}
      <div className="absolute inset-0 bg-halftone pointer-events-none" />

      {/* Top zine strip */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#1E2A78] pb-3 font-mono-code text-xs">
        <span>06 / ТАКТИЛЬНЫЙ РИЗОГРАФ И КОЛЛАЖ</span>
        <span className="text-[#FF5C4D] font-bold">КРАСКА: INDIGO + CORAL RISO</span>
      </div>

      {/* Main split */}
      <div className="relative z-10 grid grid-cols-12 gap-10 items-center flex-1 py-6 min-h-0">
        {/* Left: Layered risograph photography */}
        <div className="col-span-6 h-full max-h-[490px] relative">
          {/* Offset solid indigo layer underneath */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#1E2A78]" />
          <div className="relative h-full w-full border-2 border-[#1E2A78] bg-white overflow-hidden">
            <SlideImage
              src={risographCraftImg}
              alt="Коллаж из рваной хлопковой бумаги в кобальтовом и коралловом цветах ризографии"
              className="w-full h-full object-cover"
              fallbackTitle="Текстура ризографа"
            />
          </div>
        </div>

        {/* Right: Bold overprint typography */}
        <div className="col-span-6 flex flex-col justify-between h-full py-2">
          <div className="space-y-5">
            <div className="inline-block bg-[#FF5C4D] text-[#F5EFE6] px-3 py-1 font-mono-code text-xs font-semibold">
              АНТИ-СТЕРОИДНЫЙ ДИЗАЙН
            </div>

            <h2 className="font-unbounded font-extrabold text-[44px] leading-[1.06] text-[#1E2A78] [text-wrap:balance]">
              Живая фактура побеждает пластик
            </h2>

            <p className="font-manrope text-[17px] leading-[1.6] text-[#1E2A78]/90">
              Лёгкое смещение печати, бумага с зерном и ручной коллаж возвращают презентации ощущение авторского зина, сделанного человеком для людей.
            </p>
          </div>

          {/* 2 Tactile Rule Blocks */}
          <div className="grid grid-cols-2 gap-5 pt-4">
            <div className="bg-[#EFE6D8] border-2 border-[#1E2A78] p-5">
              <div className="font-unbounded font-bold text-lg text-[#FF5C4D] mb-2">
                Оверпринт 2+1
              </div>
              <p className="font-manrope text-[13.5px] leading-relaxed text-[#1E2A78]">
                Используйте максимум две сочные краски поверх тёплого бумажного листа.
              </p>
            </div>
            <div className="bg-[#1E2A78] text-[#F5EFE6] p-5">
              <div className="font-unbounded font-bold text-lg text-[#FF5C4D] mb-2">
                Где работает
              </div>
              <p className="font-manrope text-[13.5px] leading-relaxed text-[#F5EFE6]/90">
                Образование, креативные питчи, культурные фестивали, манифесты брендов.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#1E2A78]/30 pt-3 text-xs font-mono-code">
        <span>Unbounded + Manrope · Смещение тени +12px · Зерно хлопка</span>
        <span className="tabular-nums">06 / 12</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 07: ПРОСТРАНСТВЕННАЯ ОПТИКА (Spatial Glass & Light Refraction)
   Palette: #EBF0F5 (Titanium Frost) / #0F172A (Deep Slate) / #2563EB (Sapphire)
============================================================================ */
const OPTICAL_LAYERS = [
  {
    id: 'canvas',
    name: 'Слой 01 · Светлый холст',
    desc: 'Холодный титан #EBF0F5 вместо заезженного чёрного. Глаза не устают, а стекло выглядит как реальная оптика.',
    depth: 'Z = 0px',
  },
  {
    id: 'glass',
    name: 'Слой 02 · Рефракция',
    desc: 'Полупрозрачные панели с размытием 24px и чёткой верхней световой кромкой имитируют физический хрусталь.',
    depth: 'Z = +24px',
  },
  {
    id: 'focus',
    name: 'Слой 03 · Сапфировый фокус',
    desc: 'Один точный оптический акцент #2563EB ведёт взгляд зрителя строго к целевому действию или выводу.',
    depth: 'Z = +48px',
  },
];

export function Slide07() {
  const [activeLayer, setActiveLayer] = useState(1);

  return (
    <div className="w-[1280px] h-[720px] bg-gradient-to-br from-[#EBF0F5] via-[#F4F7FA] to-[#DCE5F0] text-[#0F172A] relative overflow-hidden flex flex-col justify-between p-12">
      {/* Subtle optical light refraction glow */}
      <div className="absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full bg-[#2563EB]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-[420px] h-[420px] rounded-full bg-white/80 blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between text-xs font-manrope font-medium text-[#475569]">
        <span>07 · Пространственная оптика и светлое стекло</span>
        <span className="font-mono-code text-[#2563EB]">SPATIAL REFRACTION 2026</span>
      </div>

      {/* Main Layout */}
      <div className="relative z-10 grid grid-cols-12 gap-8 items-center flex-1 py-6 min-h-0">
        {/* Left: Optical Prism Studio Render */}
        <div className="col-span-6 h-full max-h-[490px] relative">
          <div className="h-full w-full rounded-2xl overflow-hidden border border-white/80 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)] bg-white/50">
            <SlideImage
              src={opticalPrismImg}
              alt="Оптические стеклянные призмы и титановые кольца на светлом сланце"
              className="w-full h-full object-cover"
              fallbackTitle="Оптическая рефракция"
            />
          </div>
          {/* Floating specular glass caption */}
          <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-white/75 backdrop-blur-xl border border-white/90 px-5 py-3.5 shadow-sm flex items-center justify-between">
            <span className="font-manrope text-xs font-semibold text-[#0F172A]">
              Физика света вместо тёмного градиента
            </span>
            <span className="font-mono-code text-[11px] text-[#2563EB] tabular-nums">
              {OPTICAL_LAYERS[activeLayer].depth}
            </span>
          </div>
        </div>

        {/* Right: Interactive Z-Axis Glass Stack */}
        <div className="col-span-6 flex flex-col justify-between h-full py-1">
          <div className="space-y-3">
            <h2 className="font-manrope font-extrabold text-[40px] leading-[1.1] tracking-tight text-[#0F172A] [text-wrap:balance]">
              Иерархия глубины на&nbsp;оси&nbsp;Z
            </h2>
            <p className="font-manrope text-[16px] leading-relaxed text-[#334155]">
              Современный Spatial-стиль — это чистый титановый свет, тонкие стеклянные плоскости и полная читаемость без тёмного шума.
            </p>
          </div>

          {/* Interactive depth cards */}
          <div className="space-y-3 my-4">
            {OPTICAL_LAYERS.map((layer, idx) => {
              const isSelected = activeLayer === idx;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayer(idx)}
                  className={`w-full text-left rounded-xl p-4 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-white/85 backdrop-blur-xl border-[#2563EB]/40 shadow-[0_12px_32px_-8px_rgba(37,99,235,0.18)]'
                      : 'bg-white/40 backdrop-blur-md border-white/70 hover:bg-white/65'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-manrope font-bold text-sm ${isSelected ? 'text-[#2563EB]' : 'text-[#0F172A]'}`}>
                      {layer.name}
                    </span>
                    <span className="font-mono-code text-xs text-[#64748B] tabular-nums">
                      {layer.depth}
                    </span>
                  </div>
                  <p className="font-manrope text-[13.5px] leading-snug text-[#475569]">
                    {layer.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-xs font-manrope text-[#64748B] border-t border-[#0F172A]/10 pt-3">
        <span>Применение: SaaS, AI-продукты, аппаратный дизайн, технологии</span>
        <span className="tabular-nums font-mono-code">07 / 12</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 08: КИНЕТИЧЕСКИЙ БЕНТО-ДАШБОРД (Modular Bento Grid)
   Palette: #121316 (Graphite) / #1B1D22 (Cell) / #C4F042 (Volt 10% Accent)
============================================================================ */
type BentoAudience = 'investors' | 'clients' | 'team';

const BENTO_PRESETS: Record<
  BentoAudience,
  {
    headline: string;
    metricValue: string;
    metricLabel: string;
    density: string;
    fontTip: string;
    focusRule: string;
    modules: [string, string, string];
  }
> = {
  investors: {
    headline: 'Бенто для питча инвесторам',
    metricValue: '1.8 сек',
    metricLabel: 'время считывания ключевой юнит-экономики',
    density: '4–5 ячеек на слайд · крупная главная цифра',
    fontTip: 'Manrope Bold + JetBrains Mono (tabular-nums)',
    focusRule: 'Один кислотно-лаймовый акцент только на главном росте',
    modules: ['TAM / SAM / SOM в 1 карточке', 'Динамика выручки', 'Преимущество команды'],
  },
  clients: {
    headline: 'Бенто для запуска продукта',
    metricValue: '+42%',
    metricLabel: 'вовлечённость на демонстрации функций',
    density: 'Асимметрия 2×2 + вытянутый экран интерфейса',
    fontTip: 'Unbounded для фич + Manrope для выгод',
    focusRule: 'Каждая плитка отвечает на один вопрос клиента',
    modules: ['Главная ценность продукта', 'Сценарий за 3 шага', 'Реальные цифры кейса'],
  },
  team: {
    headline: 'Бенто для продуктового разбора',
    metricValue: '6 блоков',
    metricLabel: 'максимальная ёмкость модульной сетки без перегруза',
    density: 'Строгие 1px границы #26282E без теней',
    fontTip: 'JetBrains Mono для статусов и дат релиза',
    focusRule: 'Цвет выделяет только блокеры или приоритет квартала',
    modules: ['Карта спринта', 'Технический долг', 'Цели на следующий месяц'],
  },
};

export function Slide08() {
  const [audience, setAudience] = useState<BentoAudience>('investors');
  const data = BENTO_PRESETS[audience];

  return (
    <div className="w-[1280px] h-[720px] bg-[#121316] text-[#F4F4F6] relative overflow-hidden flex flex-col justify-between p-11">
      {/* Top interactive bar */}
      <div className="flex items-center justify-between pb-5">
        <div>
          <div className="text-xs font-mono-code text-[#8E939E] mb-1">
            08 · Кинетический бенто-дашборд
          </div>
          <h2 className="font-manrope font-extrabold text-[34px] tracking-tight leading-none">
            {data.headline}
          </h2>
        </div>

        {/* Interactive segmented audience switcher */}
        <div className="flex items-center gap-1 p-1 bg-[#1B1D22] border border-[#2A2D35] rounded-lg">
          {(
            [
              ['investors', 'Инвесторы'],
              ['clients', 'Клиенты'],
              ['team', 'Команда'],
            ] as [BentoAudience, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setAudience(key)}
              className={`px-4 py-2 text-xs font-manrope font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                audience === key
                  ? 'bg-[#C4F042] text-[#121316]'
                  : 'text-[#A0A5B1] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Modular Asymmetric Bento Grid */}
      <div className="grid grid-cols-12 grid-rows-6 gap-4 flex-1 min-h-0">
        {/* Hero Bento Cell (6 cols, 4 rows) */}
        <div className="col-span-6 row-span-4 bg-[#191B20] border border-[#282B33] rounded-2xl p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-code text-[#8E939E]">ГЛАВНЫЙ ЯКОРЬ СЛАЙДА</span>
            <span className="text-xs font-mono-code text-[#C4F042]">10% АКЦЕНТ</span>
          </div>
          <div>
            <div className="font-manrope font-extrabold text-[68px] leading-none tracking-tight text-[#C4F042] tabular-nums">
              {data.metricValue}
            </div>
            <p className="font-manrope text-[17px] text-[#D1D5DB] mt-3 max-w-[420px]">
              {data.metricLabel}
            </p>
          </div>
          <div className="pt-4 border-t border-[#282B33] text-xs font-manrope text-[#8E939E]">
            {data.focusRule}
          </div>
        </div>

        {/* Top Right Wide Cell (6 cols, 2 rows) */}
        <div className="col-span-6 row-span-2 bg-[#191B20] border border-[#282B33] rounded-2xl p-6 flex flex-col justify-between">
          <div className="text-xs font-mono-code text-[#8E939E]">ПЛОТНОСТЬ СЕТКИ</div>
          <div className="font-manrope font-bold text-[22px] text-white">
            {data.density}
          </div>
        </div>

        {/* Mid Right 2 Split Cells (3 cols each, 2 rows) */}
        <div className="col-span-3 row-span-2 bg-[#191B20] border border-[#282B33] rounded-2xl p-5 flex flex-col justify-between">
          <div className="text-xs font-mono-code text-[#8E939E]">ТИПОГРАФИКА</div>
          <div className="font-manrope font-semibold text-[15px] leading-snug text-[#E5E7EB]">
            {data.fontTip}
          </div>
        </div>

        <div className="col-span-3 row-span-2 bg-[#C4F042] text-[#121316] rounded-2xl p-5 flex flex-col justify-between">
          <div className="text-xs font-mono-code font-semibold opacity-75">ПРАВИЛО КОНТРАСТА</div>
          <div className="font-manrope font-extrabold text-[17px] leading-snug">
            Не делайте все плитки одинаковыми по размеру
          </div>
        </div>

        {/* Bottom 3-Module Architecture Strip (12 cols, 2 rows) */}
        {data.modules.map((mod, idx) => (
          <div
            key={mod}
            className="col-span-4 row-span-2 bg-[#191B20] border border-[#282B33] rounded-2xl p-5 flex flex-col justify-between"
          >
            <span className="font-mono-code text-xs text-[#8E939E] tabular-nums">
              МОДУЛЬ 0{idx + 1}
            </span>
            <span className="font-manrope font-bold text-[17px] text-[#F4F4F6]">{mod}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 text-xs font-mono-code text-[#6B7280]">
        <span>Графит #121316 · Линии 1px #282B33 · Вольт #C4F042</span>
        <span className="tabular-nums">08 / 12</span>
      </div>
    </div>
  );
}
