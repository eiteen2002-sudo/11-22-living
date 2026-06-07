import { useEffect, useState } from "react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";

export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface AnimatedTestimonialsProps {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  testimonials: Testimonial[];
  trustedCompanies?: string[];
  autoplay?: boolean;
  intervalMs?: number;
}

export function AnimatedTestimonials({
  title = "La experiencia de nuestros clientes",
  subtitle,
  badgeText,
  testimonials,
  trustedCompanies = [],
  autoplay = true,
  intervalMs = 6500,
}: AnimatedTestimonialsProps) {
  const [active, setActive] = useState(0);

  const go = (dir: 1 | -1) =>
    setActive((i) => (i + dir + testimonials.length) % testimonials.length);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => go(1), intervalMs);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, intervalMs, testimonials.length]);

  return (
    <div className="mx-auto w-full max-w-7xl px-6">
      {/* Cabecera */}
      <div className="mx-auto mb-16 max-w-3xl text-center">
        {badgeText && (
          <span className="inline-block rounded-full border border-[#bfa37a]/30 px-5 py-1.5 text-[10px] font-light uppercase tracking-[0.4em] text-[#bfa37a]">
            {badgeText}
          </span>
        )}
        <h2 className="mt-6 font-serif text-4xl leading-[1.05] tracking-tight text-[#1c1b18] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-5 text-[13px] font-light uppercase tracking-[0.35em] text-[#1c1b18]/55">
            {subtitle}
          </p>
        )}
      </div>

      {/* Cuerpo principal */}
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-20">
        {/* Pila de imágenes */}
        <div className="relative mx-auto h-[420px] w-full max-w-md lg:col-span-5">
          {testimonials.map((t, i) => {
            const offset = i - active;
            const isActive = offset === 0;
            const z = testimonials.length - Math.abs(offset);
            return (
              <div
                key={t.name}
                className="absolute inset-0 overflow-hidden rounded-[2px] transition-all duration-700 ease-out"
                style={{
                  transform: `translate(${offset * 18}px, ${
                    offset * 14
                  }px) rotate(${offset * 3}deg) scale(${
                    isActive ? 1 : 0.94
                  })`,
                  opacity: Math.abs(offset) > 2 ? 0 : isActive ? 1 : 0.55,
                  zIndex: z,
                  filter: isActive ? "none" : "grayscale(40%)",
                }}
              >
                <img
                  src={t.src}
                  alt={t.name}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1b18]/40 via-transparent to-transparent" />
              </div>
            );
          })}

          {/* Quote flotante */}
          <div
            className="absolute -bottom-6 -left-6 flex h-14 w-14 items-center justify-center rounded-full"
            style={{ backgroundColor: "#bfa37a" }}
          >
            <Quote size={18} strokeWidth={1.25} className="text-[#1c1b18]" />
          </div>
        </div>

        {/* Texto */}
        <div className="lg:col-span-7">
          <div className="relative min-h-[260px]">
            {testimonials.map((t, i) => (
              <blockquote
                key={t.name}
                className="absolute inset-0 transition-all duration-700 ease-out"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform:
                    i === active ? "translateY(0)" : "translateY(20px)",
                  pointerEvents: i === active ? "auto" : "none",
                }}
              >
                <p className="font-serif text-2xl leading-[1.35] tracking-tight text-[#1c1b18] sm:text-3xl lg:text-[2rem]">
                  "{t.quote}"
                </p>
                <footer className="mt-10 flex items-center gap-5">
                  <span className="block h-px w-12 bg-[#bfa37a]" />
                  <div>
                    <div className="font-serif text-lg text-[#1c1b18]">
                      {t.name}
                    </div>
                    <div className="mt-1 text-[11px] font-light uppercase tracking-[0.3em] text-[#1c1b18]/55">
                      {t.designation}
                    </div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Controles */}
          <div className="mt-12 flex items-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Testimonio anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1c1b18]/15 text-[#1c1b18] transition-all duration-300 hover:border-[#bfa37a] hover:text-[#bfa37a]"
            >
              <ArrowLeft size={15} strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Testimonio siguiente"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1c1b18]/15 text-[#1c1b18] transition-all duration-300 hover:border-[#bfa37a] hover:text-[#bfa37a]"
            >
              <ArrowRight size={15} strokeWidth={1.25} />
            </button>

            <div className="ml-2 flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  className="h-px transition-all duration-500"
                  style={{
                    width: i === active ? 36 : 14,
                    backgroundColor:
                      i === active ? "#bfa37a" : "rgba(28,27,24,0.25)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Firmas de confianza */}
      {trustedCompanies.length > 0 && (
        <div className="mt-28 border-t border-[#1c1b18]/10 pt-12">
          <p className="mb-8 text-center text-[10px] font-light uppercase tracking-[0.45em] text-[#1c1b18]/45">
            Colaboramos con firmas internacionales de arquitectura y diseño
          </p>
          <div className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {trustedCompanies.map((c) => (
              <span
                key={c}
                className="text-center font-serif text-[15px] tracking-[0.05em] text-[#1c1b18]/70 transition-colors duration-300 hover:text-[#bfa37a]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
