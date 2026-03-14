import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { image: "/images/hero-slide-1.jpg" },
  { image: "/images/hero-slide-2.jpg" },
  {
    title: "ACCUMULATOR OF THE DAY",
    subtitle: "10% BONUS",
    description: "On express bets",
    bg: "from-[hsl(25,80%,30%)] to-[hsl(25,60%,18%)]",
  },
];

const HeroSlide = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

  const slide = slides[current];

  return (
    <div className="relative w-full h-[120px] md:h-[180px] md:rounded-lg overflow-hidden mb-2 md:mb-3">
      {slide.image ? (
        <img src={slide.image} alt="Promo" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} transition-all duration-500`} />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-primary-foreground">
            <p className="text-[10px] md:text-xs font-semibold tracking-widest uppercase opacity-80 mb-1">{slide.description}</p>
            <h2 className="text-lg md:text-2xl font-black tracking-tight mb-1">{slide.title}</h2>
            <p className="text-base md:text-xl font-black px-4 py-1 rounded bg-accent text-accent-foreground">{slide.subtitle}</p>
          </div>
        </>
      )}
      <button
        onClick={prev}
        className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
      >
        <ChevronLeft size={14} />
      </button>
      <button
        onClick={next}
        className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
      >
        <ChevronRight size={14} />
      </button>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-colors ${i === current ? "bg-accent" : "bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlide;
