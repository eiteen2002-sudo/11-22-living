import { useEffect, useRef, useState } from "react";

interface IntroAnimationProps {
  headline?: string;
  scrollLabel?: string;
}

export function IntroAnimation({
  headline = "Arquitectura atemporal. Disciplina sin concesiones.",
  scrollLabel = "DESLIZA PARA EXPLORAR",
}: IntroAnimationProps) {
  /* Contenedor alto que define el rango de scroll del hero.
     Mientras este bloque está en viewport, la animación progresa;
     al pasarlo, el scroll nativo continúa hacia las siguientes
     secciones sin interceptación. */
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const passed = -rect.top;
      const p = Math.min(1, Math.max(0, passed / Math.max(1, total)));
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Curvas derivadas del progreso — estado inicial ya editorial */
  const monogramScale = 1 + progress * 3.5;                 // 1 → 4.5 al final
  const monogramOpacity = 0.55 - progress * 0.55;           // 0.55 → 0
  const headlineOpacity = Math.max(0, 1 - progress * 1.4);  // 1 → 0
  const headlineY = progress * 30;                          // 0 → 30
  const scrollHintOpacity = Math.max(0, 1 - progress * 3);

  const words = headline.split(" ");

  return (
    <div ref={wrapperRef} className="relative w-full" style={{ height: "220vh" }}>
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Capa de textura sutil */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 50%, rgba(191,163,122,0.08) 0%, rgba(251,251,249,0) 70%)",
          }}
        />

        {/* Hairlines decorativos */}
        <div className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-[#bfa37a]/40 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-24 mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-[#bfa37a]/40 to-transparent" />

        {/* Etiqueta superior */}
        <div className="absolute left-1/2 top-28 -translate-x-1/2 text-[10px] font-light uppercase tracking-[0.5em] text-[#1c1b18]/55">
          — Madrid · Established MMXXIV —
        </div>

        {/* Monograma — se expande con el scroll */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
          style={{
            transform: `scale(${monogramScale})`,
            opacity: monogramOpacity,
            transition: "opacity 200ms linear",
          }}
        >
          <span
            className="font-serif text-[22vw] leading-none tracking-[-0.04em]"
            style={{ color: "#bfa37a" }}
          >
            11<span className="mx-3 text-[#1c1b18]/40">|</span>22
          </span>
        </div>

        {/* Headline — emerge al final del scroll */}
        <h1
          className="relative z-10 mx-auto max-w-5xl px-6 text-center font-serif text-4xl leading-[1.05] tracking-tight text-[#1c1b18] sm:text-5xl md:text-6xl lg:text-7xl"
          style={{
            opacity: headlineOpacity,
            transform: `translateY(${headlineY}px)`,
            transition: "opacity 200ms linear, transform 200ms linear",
          }}
        >
          {words.map((w, i) => (
            <span
              key={i}
              className={
                w.toLowerCase() === "atemporal." || w.toLowerCase() === "concesiones."
                  ? "italic text-[#bfa37a]"
                  : ""
              }
            >
              {w}{" "}
            </span>
          ))}
        </h1>

        {/* Indicador de scroll */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{ opacity: scrollHintOpacity, transition: "opacity 200ms linear" }}
        >
          <span className="text-[10px] font-light uppercase tracking-[0.45em] text-[#1c1b18]/60">
            {scrollLabel}
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-[#bfa37a]/30">
            <span className="absolute left-0 top-0 block h-1/2 w-full animate-[slideDown_2s_ease-in-out_infinite] bg-[#bfa37a]" />
          </span>
        </div>

        {/* Keyframe inline */}
        <style>{`
          @keyframes slideDown {
            0%   { transform: translateY(-100%); }
            50%  { transform: translateY(100%); }
            100% { transform: translateY(100%); }
          }
        `}</style>
      </div>
    </div>
  );
}
