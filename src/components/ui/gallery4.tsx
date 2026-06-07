import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

interface Gallery4Props {
  title?: string;
  description?: string;
  items: Gallery4Item[];
}

export function Gallery4({
  title = "Residencias Exclusivas",
  description,
  items,
}: Gallery4Props) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  /* Cálculo de progreso del scroll horizontal */
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      setProgress(p);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const scrollBy = (dir: "prev" | "next") => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : 400;
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-6">
      {/* Cabecera */}
      <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-block text-[10px] font-light uppercase tracking-[0.45em] text-[#bfa37a]">
            — Colección Curada
          </span>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight text-[#1c1b18] sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          {description && (
            <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-[#1c1b18]/65">
              {description}
            </p>
          )}
        </div>

        {/* Controles */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollBy("prev")}
            aria-label="Anterior"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#1c1b18]/15 text-[#1c1b18] transition-all duration-300 hover:border-[#bfa37a] hover:text-[#bfa37a]"
          >
            <ArrowLeft size={16} strokeWidth={1.25} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy("next")}
            aria-label="Siguiente"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#1c1b18]/15 text-[#1c1b18] transition-all duration-300 hover:border-[#bfa37a] hover:text-[#bfa37a]"
          >
            <ArrowRight size={16} strokeWidth={1.25} />
          </button>
        </div>
      </div>

      {/* Carrusel */}
      <div
        ref={scrollerRef}
        className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <a
            data-card
            key={item.id}
            href={item.href}
            className="group relative flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-[2px] sm:w-[480px] lg:w-[520px]"
          >
            {/* Imagen */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1c1b18]/5">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
              {/* Overlay gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1b18]/85 via-[#1c1b18]/20 to-transparent" />

              {/* Etiqueta esquina superior */}
              <span className="absolute left-5 top-5 text-[10px] font-light uppercase tracking-[0.4em] text-[#fbfbf9]/85">
                — Residencia
              </span>

              {/* Contenido inferior sobre imagen */}
              <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                <h3 className="font-serif text-2xl tracking-tight text-[#fbfbf9] lg:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 line-clamp-3 max-w-md text-[13px] font-light leading-relaxed text-[#fbfbf9]/75">
                  {item.description}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.4em] text-[#bfa37a] transition-all duration-300 group-hover:gap-3">
                  Ver detalles
                  <ArrowUpRight size={14} strokeWidth={1.25} />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Indicador de progreso */}
      <div className="mt-10 flex items-center gap-4">
        <div className="relative h-px flex-1 bg-[#1c1b18]/10">
          <div
            className="absolute left-0 top-0 h-px bg-[#bfa37a] transition-all duration-300"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <span className="text-[10px] font-light uppercase tracking-[0.4em] text-[#1c1b18]/45">
          {items.length} propiedades
        </span>
      </div>
    </div>
  );
}
