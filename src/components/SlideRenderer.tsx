import { Slide01, Slide02, Slide03, Slide04 } from './slides/SlidesPart1';
import { Slide05, Slide06, Slide07, Slide08 } from './slides/SlidesPart2';
import { Slide09, Slide10, Slide11, Slide12 } from './slides/SlidesPart3';

interface SlideRendererProps {
  index: number;
  onNext: () => void;
  onSelectSlide: (idx: number) => void;
}

export function SlideRenderer({ index, onNext, onSelectSlide }: SlideRendererProps) {
  switch (index) {
    case 0:
      return <Slide01 onNext={onNext} />;
    case 1:
      return <Slide02 />;
    case 2:
      return <Slide03 />;
    case 3:
      return <Slide04 />;
    case 4:
      return <Slide05 />;
    case 5:
      return <Slide06 />;
    case 6:
      return <Slide07 />;
    case 7:
      return <Slide08 />;
    case 8:
      return <Slide09 />;
    case 9:
      return <Slide10 />;
    case 10:
      return <Slide11 onSelectSlide={onSelectSlide} />;
    case 11:
      return <Slide12 onSelectSlide={onSelectSlide} />;
    default:
      return <Slide01 onNext={onNext} />;
  }
}
