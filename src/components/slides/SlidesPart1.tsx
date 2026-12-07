import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SlideImage } from '../SlideImage';
import brutalistMonolithImg from '../../assets/images/brutalist_monolith_cover_1796661876696.jpg';
import japandiGalleryImg from '../../assets/images/japandi_gallery_light_1796661878116.jpg';
import cinemaNoirImg from '../../assets/images/cinema_noir_beam_1796661878388.jpg';

interface SlideProps {
  onNext: () => void;
  onSelectSlide?: (index: number) => void;
}

/* ============================================================================
   SLIDE 01: КОНСТРУКТИВИСТСКИЙ МОНОЛИТ (Swiss Neo-Brutalist Editorial)
   Palette: #F4F1EA (Archival Cream) / #0E0E0E (Jet Ink) / #E63B2E (Vermilion)
============================================================================ */
export function Slide01({ onNext }: SlideProps) {
  return (
    <div className="w-[1280px] h-[720px] bg-[#F4F1EA] text-[#0E0E0E] relative overflow-hidden flex flex-col justify-between p-12 select-none">
      {/* Top structural hairline & index */}
      <div className="flex items-center justify-between border-b border-[#0E0E0E] pb-4 text-xs tracking-wider uppercase font-manrope font-semibold">
        <span>Коллекция визуальных систем · 12 уникальных сцен</span>
        <span className="tabular-nums">01 / 12 · Конструктивистский монолит</span>
      </div>

      {/* Main 12-column asymmetric Swiss poster layout */}
      <div className="grid grid-cols-12 gap-8 items-stretch flex-1 py-8 min-h-0">
        <div className="col-span-7 flex flex-col justify-between pr-4">
          <div className="space-y-5">
            <div className="flex items-center gap-3 text-sm font-manrope font-semibold text-[#E63B2E]">
              <span>Манифест современного дизайна</span>
            </div>

            <h1 className="font-unbounded font-extrabold text-[54px] leading-[1.03] tracking-tight text-[#0E0E0E] [text-wrap:balance]">
              Выбор стиля презентации
            </h1>

            <p className="font-manrope text-[19px] leading-[1.55] text-[#2B2927] max-w-[560px]">
              Каждый следующий слайд этой колоды выполнен в&nbsp;новом актуальном стиле — без
              шаблонов Gamma.ai, однотипных карточек и&nbsp;неоновых рамок.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-[#0E0E0E]/20 pt-6">
            <div>
              <div className="font-unbounded font-bold text-2xl tabular-nums">12</div>
              <div className="font-manrope text-xs text-[#4B4844] mt-1">
                Неповторяющихся визуальных языков
              </div>
            </div>
            <div>
              <div className="font-unbounded font-bold text-2xl tabular-nums text-[#E63B2E]">0</div>
              <div className="font-manrope text-xs text-[#4B4844] mt-1">
                Базовых шаблонов и клише
              </div>
            </div>
            <div className="flex items-end justify-end">
              <button
                onClick={onNext}
                className="group inline-flex items-center gap-3 bg-[#0E0E0E] text-[#F4F1EA] hover:bg-[#E63B2E] transition-colors px-6 py-3.5 text-sm font-manrope font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Смотреть коллекцию</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right sculptural museum poster frame */}
        <div className="col-span-5 flex flex-col h-full min-h-0">
          <div className="relative flex-1 border border-[#0E0E0E] bg-[#E8E4DB] p-3 flex flex-col min-h-0">
            <div className="relative flex-1 overflow-hidden min-h-0">
              <SlideImage
                src={brutalistMonolithImg}
                alt="Монументальная конструктивистская скульптура из бетона и стали"
                className="w-full h-full object-cover object-center"
                fallbackTitle="Конструктивистский монолит"
              />
            </div>
            <div className="pt-2.5 flex items-center justify-between text-[11px] font-mono-code text-[#3D3A36]">
              <span>Архитектура формы · 2026</span>
              <span className="text-[#E63B2E] font-semibold">Сетка 12×</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Swiss footer bar */}
      <div className="flex items-center justify-between border-t border-[#0E0E0E]/25 pt-3 text-xs font-manrope text-[#4B4844]">
        <span>Навигация стрелками ← → или кликом</span>
        <span className="font-mono-code">Швейцарский необрутализм · #F4F1EA / #0E0E0E / #E63B2E</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 02: ЖУРНАЛЬНЫЙ РАЗВОРОТ (Editorial Broadsheet)
   Palette: #FAF7F2 (Paper) / #1A1816 (Ink) / #1F4E3D (Forest Sage)
============================================================================ */
export function Slide02() {
  return (
    <div className="w-[1280px] h-[720px] bg-[#FAF7F2] text-[#1A1816] relative overflow-hidden flex flex-col justify-between px-14 py-10">
      {/* Masthead */}
      <header className="border-b-2 border-[#1A1816] pb-3 flex items-baseline justify-between">
        <div className="font-playfair font-bold text-2xl tracking-tight">
          Визуальная Редакция
        </div>
        <div className="flex items-center gap-4 text-xs font-manrope text-[#57524C]">
          <span>Выпуск № 02</span>
          <span aria-hidden="true">·</span>
          <span>Стиль: Журнальный разворот (Broadsheet)</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#1F4E3D] font-semibold">Аналитика восприятия</span>
        </div>
      </header>

      {/* Lead Story Title */}
      <div className="py-5 border-b border-[#1A1816]/20">
        <h2 className="font-playfair font-bold text-[44px] leading-[1.08] tracking-tight text-[#1A1816] max-w-[960px] [text-wrap:balance]">
          Почему шаблоны генераторов умирают на&nbsp;третьей секунде просмотра
        </h2>
        <p className="font-lora italic text-lg text-[#4D4842] mt-2">
          Когда каждый слайд выглядит как «три карточки с градиентной рамкой», аудитория перестаёт верить в уникальность самой идеи.
        </p>
      </div>

      {/* 3-Column Broadsheet Body */}
      <div className="grid grid-cols-12 gap-8 flex-1 py-6 min-h-0">
        {/* Column 1: Drop cap editorial prose */}
        <div className="col-span-4 pr-6 border-r border-[#1A1816]/15 flex flex-col justify-between">
          <p className="font-lora text-[15px] leading-[1.68] text-[#282522] first-letter:text-[52px] first-letter:font-playfair first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:text-[#1F4E3D]">
            Усталость от шаблонных автопилотов наступает мгновенно. Глаз зрителя за доли секунды считывает знакомый тёмно-синий фон, фиолетово-оранжевый градиент и три одинаковых прямоугольника с точками-буллитами.
          </p>
          <div className="border-t border-[#1A1816]/15 pt-4 mt-4">
            <div className="text-xs font-manrope font-semibold text-[#1F4E3D] mb-1">
              Когда выбирать Broadsheet
            </div>
            <p className="font-manrope text-[13px] leading-relaxed text-[#4D4842]">
              Идеально для рыночных обзоров, эссе, бренд-стратегий и презентаций, где важен интеллектуальный вес слова.
            </p>
          </div>
        </div>

        {/* Column 2: Comparison Ledger */}
        <div className="col-span-5 pr-6 border-r border-[#1A1816]/15 flex flex-col justify-between">
          <div>
            <h3 className="font-playfair font-bold text-xl mb-4">
              Автопилот против авторской режиссуры
            </h3>
            <div className="divide-y divide-[#1A1816]/15 border-y border-[#1A1816]/15 font-manrope text-[13.5px]">
              <div className="py-3 grid grid-cols-12 gap-3">
                <span className="col-span-4 font-semibold text-[#6B655E]">Ритм слайдов</span>
                <span className="col-span-8 text-[#1A1816]">Смена композиции вместо клонирования сетки 1-в-1</span>
              </div>
              <div className="py-3 grid grid-cols-12 gap-3">
                <span className="col-span-4 font-semibold text-[#6B655E]">Типографика</span>
                <span className="col-span-8 text-[#1A1816]">Контрастная пара шрифтов вместо системного гротеска</span>
              </div>
              <div className="py-3 grid grid-cols-12 gap-3">
                <span className="col-span-4 font-semibold text-[#6B655E]">Цвет</span>
                <span className="col-span-8 text-[#1A1816]">Строгая формула 60–30–10 вместо радужных обводок</span>
              </div>
              <div className="py-3 grid grid-cols-12 gap-3">
                <span className="col-span-4 font-semibold text-[#6B655E]">Фокус</span>
                <span className="col-span-8 text-[#1A1816]">Один доминирующий якорь на каждом экране</span>
              </div>
            </div>
          </div>

          <div className="text-xs font-manrope text-[#6B655E]">
            Источник наблюдения · Анализ 40+ AI-презентаций и редакционных гайдов 2025–2026 гг.
          </div>
        </div>

        {/* Column 3: Pull quote & metric */}
        <div className="col-span-3 flex flex-col justify-between">
          <blockquote className="border-y border-[#1F4E3D] py-5">
            <p className="font-playfair italic text-[22px] leading-[1.35] text-[#1A1816]">
              «Читатель доверяет тексту, когда вёрстка уважает его зрение и&nbsp;не&nbsp;кричит неоном.»
            </p>
          </blockquote>

          <div className="bg-[#EFECE4] p-5 border border-[#1A1816]/15">
            <div className="font-playfair font-bold text-4xl tabular-nums text-[#1F4E3D]">3 сек</div>
            <div className="font-manrope text-xs leading-relaxed text-[#4D4842] mt-2">
              ровно столько требуется зрителю, чтобы отличить ручную редакционную работу от генератора шаблонов.
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#1A1816]/25 pt-2.5 flex justify-between text-[11px] font-manrope text-[#6B655E]">
        <span>Playfair Display + Lora · Бумага #FAF7F2 · Акцент лесной шалфей #1F4E3D</span>
        <span className="tabular-nums">02 / 12</span>
      </footer>
    </div>
  );
}

/* ============================================================================
   SLIDE 03: АРХИТЕКТУРНЫЙ МИНИМАЛИЗМ (Japandi Gallery)
   Palette: #ECE8E1 (Travertine) / #201E1B (Charcoal) / #7A6F63 (Warm Stone)
============================================================================ */
export function Slide03() {
  return (
    <div className="w-[1280px] h-[720px] bg-[#ECE8E1] text-[#201E1B] relative overflow-hidden flex flex-col justify-between p-14">
      {/* Whisper top line */}
      <div className="flex items-center justify-between text-xs font-manrope text-[#7A6F63] tracking-wide">
        <span>03 · Архитектурный минимализм (Japandi)</span>
        <span>Галерея тишины</span>
      </div>

      {/* Main calm asymmetric composition */}
      <div className="grid grid-cols-12 gap-12 items-center flex-1 my-4 min-h-0">
        {/* Left: Generous negative space + serene serif */}
        <div className="col-span-5 flex flex-col justify-center space-y-8">
          <h2 className="font-cormorant font-semibold text-[54px] leading-[1.04] tracking-tight text-[#201E1B] [text-wrap:balance]">
            Тишина работает громче декора
          </h2>

          <p className="font-manrope text-[16px] leading-[1.75] text-[#4E4841] max-w-[400px]">
            Когда на слайде остаётся 60% чистого воздуха, единственная фотография и три выверенные строки обретают вес музейного экспоната.
          </p>

          <div className="pt-4 border-t border-[#201E1B]/15 grid grid-cols-2 gap-6 text-xs font-manrope">
            <div>
              <div className="text-[#7A6F63] mb-1">Для каких задач</div>
              <div className="font-medium text-[#201E1B]">Люкс, архитектура, визионерские речи</div>
            </div>
            <div>
              <div className="text-[#7A6F63] mb-1">Главное правило</div>
              <div className="font-medium text-[#201E1B]">Один смысл — один фокусный объект</div>
            </div>
          </div>
        </div>

        {/* Right: Calm travertine gallery visual */}
        <div className="col-span-7 h-full max-h-[500px] flex flex-col justify-center">
          <div className="relative w-full h-full overflow-hidden">
            <SlideImage
              src={japandiGalleryImg}
              alt="Минималистичная галерея из светлого травертина и дуба в утреннем солнце"
              className="w-full h-full object-cover"
              fallbackTitle="Галерея из травертина"
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-manrope text-[#7A6F63]">
            <span>Илл. 03 — Свет, фактура камня и пауза между элементами</span>
            <span className="font-mono-code">#ECE8E1 · #201E1B</span>
          </div>
        </div>
      </div>

      {/* Bottom subtle ruler */}
      <div className="flex items-center justify-between text-[11px] font-manrope text-[#7A6F63] border-t border-[#201E1B]/10 pt-3">
        <span>Cormorant Garamond + Manrope · Отсутствие рамок и теней</span>
        <span className="tabular-nums">03 / 12</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 04: КИНЕМАТОГРАФИЧЕСКИЙ НУАР (A24 Film Frame 2.39:1)
   Palette: #0B0B0D (Obsidian) / #F3EFEA (Warm Ivory) / #D99B52 (Tungsten)
============================================================================ */
const NOIR_ACTS = [
  {
    id: 'exposition',
    label: '01. Экспозиция',
    quote: 'Погрузите зал в атмосферу одним широким кадром прежде, чем называть цифры.',
    tip: 'Используйте тёплое затемнение поверх фото (scrim), чтобы белый текст считывался с контрастом ≥ 7:1.',
  },
  {
    id: 'climax',
    label: '02. Кульминация',
    quote: 'Оставьте на экране только конфликт: проблему рынка или прорыв продукта.',
    tip: 'Вольфрамовый янтарь #D99B52 работает точечно как луч прожектора, а не как кислотная заливка.',
  },
  {
    id: 'finale',
    label: '03. Развязка',
    quote: 'Финальный тезис должен звучать как титр хорошего фильма — коротко и без суеты.',
    tip: 'Уберите боковые списки: пусть зритель запомнит одну сцену и один конкретный вывод.',
  },
];

export function Slide04() {
  const [actIndex, setActIndex] = useState(0);
  const currentAct = NOIR_ACTS[actIndex];

  return (
    <div className="w-[1280px] h-[720px] bg-[#0B0B0D] text-[#F3EFEA] relative overflow-hidden flex flex-col justify-between">
      {/* Top 2.39:1 letterbox cinema bar */}
      <div className="h-[52px] bg-[#050506] border-b border-white/10 px-12 flex items-center justify-between text-xs font-manrope text-[#9E9A93] z-20">
        <span>04 · Кинематографический нуар</span>
        <div className="flex items-center gap-2">
          {NOIR_ACTS.map((act, idx) => (
            <button
              key={act.id}
              onClick={() => setActIndex(idx)}
              className={`px-3 py-1 text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                actIndex === idx
                  ? 'bg-[#D99B52] text-[#0B0B0D] font-semibold'
                  : 'text-[#A3A3A8] hover:text-white'
              }`}
            >
              {act.label}
            </button>
          ))}
        </div>
        <span className="font-mono-code tabular-nums">2.39:1 ANAMORPHIC</span>
      </div>

      {/* Main widescreen frame */}
      <div className="relative flex-1 overflow-hidden flex items-end">
        <SlideImage
          src={cinemaNoirImg}
          alt="Бетонный кинозал в темноте с тёплым лучом проектора"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackTitle="Кинематографический кадр"
        />
        {/* Film grain & measured gradient scrim for AA+ contrast */}
        <div className="absolute inset-0 bg-film-grain pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/65 to-black/25 pointer-events-none" />

        {/* Foreground editorial typography */}
        <div className="relative z-10 w-full px-14 pb-10 grid grid-cols-12 gap-8 items-end">
          <div className="col-span-7 space-y-4">
            <div className="text-xs font-manrope tracking-widest uppercase text-[#D99B52] font-semibold">
              Драматургия тёмной сцены
            </div>
            <h2 className="font-playfair font-medium text-[46px] leading-[1.08] text-[#F3EFEA] [text-wrap:balance]">
              Тёмный стиль — это свет и&nbsp;пауза, а&nbsp;не&nbsp;фиолетовый неон
            </h2>
            <p className="font-manrope text-[16px] leading-relaxed text-[#D4CFC7] max-w-[580px]">
              {currentAct.quote}
            </p>
          </div>

          <div className="col-span-5 bg-[#121215]/90 backdrop-blur-md border border-white/15 p-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-code text-[#D99B52]">
              <span>РЕЖИССУРА СЦЕНЫ</span>
              <span>{currentAct.label}</span>
            </div>
            <p className="font-manrope text-[14px] leading-relaxed text-[#E5E0D8]">
              {currentAct.tip}
            </p>
            <div className="pt-2 border-t border-white/10 text-[11px] font-manrope text-[#9E9A93]">
              Применение: keynote-выступления, запуски продуктов, питчи со сцены
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 2.39:1 letterbox bar */}
      <div className="h-[46px] bg-[#050506] border-t border-white/10 px-12 flex items-center justify-between text-[11px] font-manrope text-[#8A867F] z-20">
        <span>Playfair Display + Manrope · Обсидиан #0B0B0D · Вольфрам #D99B52</span>
        <span className="tabular-nums">04 / 12</span>
      </div>
    </div>
  );
}
