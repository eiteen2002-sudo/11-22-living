import { useEffect, useState, type ComponentType, type FormEvent } from "react";
import {
  Home,
  Code2,
  Tag,
  Briefcase,
  Mail,
  Palette,
  Workflow,
  Megaphone,
  Sparkles,
  LifeBuoy,
  Check,
  ArrowUpRight,
  ArrowRight,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Github,
} from "lucide-react";

/* ──────────────────────────────────────────────────────────────
   Tokens de marca — 1122 STUDIO
   ────────────────────────────────────────────────────────────── */
const BRAND = {
  bg: "#0b0c12",
  surface: "#15171f",
  accent: "#7c5cff",
  accent2: "#34e7c4",
  text: "#f5f6fb",
  mute: "rgba(245, 246, 251, 0.6)",
  border: "rgba(124, 92, 255, 0.25)",
} as const;

/* ──────────────────────────────────────────────────────────────
   Navegación
   ────────────────────────────────────────────────────────────── */
type NavItem = {
  name: string;
  url: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
};

const navItems: NavItem[] = [
  { name: "Inicio", url: "#inicio", icon: Home },
  { name: "Servicios", url: "#servicios", icon: Code2 },
  { name: "Planes", url: "#planes", icon: Tag },
  { name: "Portafolio", url: "#portafolio", icon: Briefcase },
  { name: "Contacto", url: "#contacto", icon: Mail },
];

function NavBar() {
  const [active, setActive] = useState<string>(navItems[0]?.name ?? "");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navItems.forEach((item) => {
      const id = item.url.replace("#", "");
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(item.name);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="fixed left-1/2 top-6 z-50 -translate-x-1/2 transition-all duration-500">
      <nav
        className={`flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "border-[#7c5cff]/30 bg-[#0b0c12]/85 shadow-[0_8px_32px_-12px_rgba(124,92,255,0.35)]"
            : "border-[#7c5cff]/15 bg-[#0b0c12]/55"
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.name;
          return (
            <a
              key={item.name}
              href={item.url}
              onClick={() => setActive(item.name)}
              className={`relative cursor-pointer rounded-full px-5 py-2 text-[12px] font-light tracking-[0.18em] transition-colors duration-300 ${
                isActive ? "text-[#f5f6fb]" : "text-[#f5f6fb]/55 hover:text-[#f5f6fb]"
              }`}
            >
              <span className="hidden uppercase md:inline">{item.name}</span>
              <Icon size={16} strokeWidth={1.25} className="md:hidden" />

              {isActive && (
                <span className="absolute inset-0 -z-10 rounded-full bg-[#7c5cff]/15">
                  <span className="absolute -top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-[#7c5cff]">
                    <span className="absolute -top-2 -left-2 h-6 w-14 rounded-full bg-[#7c5cff]/40 blur-md" />
                    <span className="absolute -top-1 left-0 h-6 w-10 rounded-full bg-[#7c5cff]/40 blur-md" />
                    <span className="absolute top-0 left-2 h-4 w-6 rounded-full bg-[#7c5cff]/40 blur-sm" />
                  </span>
                </span>
              )}
            </a>
          );
        })}
      </nav>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Hero
   ────────────────────────────────────────────────────────────── */
const heroStats = [
  { value: "+50", label: "Proyectos entregados" },
  { value: "98%", label: "Clientes satisfechos" },
  { value: "24/7", label: "Soporte continuo" },
];

function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden px-6 pb-24 pt-44 lg:pb-32 lg:pt-56"
    >
      {/* Glow decorativo */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: BRAND.accent, opacity: 0.18 }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 h-[360px] w-[360px] rounded-full blur-[140px]"
        style={{ background: BRAND.accent2, opacity: 0.12 }}
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <span
          className="inline-block text-[11px] font-light uppercase tracking-[0.4em]"
          style={{ color: BRAND.accent2 }}
        >
          — Estudio de Productos Digitales
        </span>

        <h1
          className="mt-8 font-display text-4xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ color: BRAND.text }}
        >
          Convertimos ideas en{" "}
          <span style={{ color: BRAND.accent }}>productos digitales</span> que
          generan resultados.
        </h1>

        <p
          className="mx-auto mt-8 max-w-2xl text-[15px] font-light leading-relaxed sm:text-base"
          style={{ color: BRAND.mute }}
        >
          Diseñamos, construimos y escalamos sitios web, apps, marcas y
          sistemas automatizados para negocios que quieren crecer sin
          fricción. Un equipo, un proceso claro, resultados medibles.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#servicios"
            className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-[12px] font-medium uppercase tracking-[0.3em] transition-transform duration-300 hover:-translate-y-0.5"
            style={{ backgroundColor: BRAND.accent, color: BRAND.bg }}
          >
            Ver servicios
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-3 rounded-full border px-8 py-4 text-[12px] font-light uppercase tracking-[0.3em] transition-colors duration-300 hover:border-[#7c5cff]"
            style={{ borderColor: BRAND.border, color: BRAND.text }}
          >
            Solicitar propuesta
          </a>
        </div>

        <div className="mx-auto mt-20 grid max-w-2xl grid-cols-3 gap-6 border-t pt-10" style={{ borderColor: BRAND.border }}>
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl sm:text-4xl" style={{ color: BRAND.text }}>
                {stat.value}
              </div>
              <div
                className="mt-2 text-[10px] font-light uppercase tracking-[0.25em]"
                style={{ color: BRAND.mute }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   Servicios
   ────────────────────────────────────────────────────────────── */
const servicios = [
  {
    icon: Code2,
    title: "Desarrollo Web & Apps",
    description:
      "Sitios, landing pages y aplicaciones web a medida, rápidas, escalables y con código limpio.",
  },
  {
    icon: Palette,
    title: "Diseño UI/UX",
    description:
      "Interfaces intuitivas y sistemas de diseño que elevan la experiencia de tus usuarios.",
  },
  {
    icon: Workflow,
    title: "Automatización & IA",
    description:
      "Flujos automatizados, integraciones y soluciones con inteligencia artificial para tu operación.",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    description:
      "Estrategias de contenido, SEO y campañas pagas para hacer crecer tu marca de forma medible.",
  },
  {
    icon: Sparkles,
    title: "Branding Digital",
    description:
      "Identidad visual, logotipos y guías de marca pensadas para negocios y productos digitales.",
  },
  {
    icon: LifeBuoy,
    title: "Mantenimiento & Soporte",
    description:
      "Soporte técnico continuo, actualizaciones, monitoreo y mejoras de rendimiento.",
  },
];

function ServicesSection() {
  return (
    <section id="servicios" className="relative w-full px-6 py-24 lg:py-32" style={{ backgroundColor: BRAND.bg }}>
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span
            className="inline-block text-[10px] font-light uppercase tracking-[0.45em]"
            style={{ color: BRAND.accent2 }}
          >
            — Lo que hacemos
          </span>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: BRAND.text }}>
            Servicios digitales de extremo a extremo
          </h2>
          <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed" style={{ color: BRAND.mute }}>
            Desde la idea inicial hasta el lanzamiento y el crecimiento
            sostenido. Combinamos estrategia, diseño y tecnología en un solo
            equipo.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio) => {
            const Icon = servicio.icon;
            return (
              <div
                key={servicio.title}
                className="group rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: BRAND.border, backgroundColor: BRAND.surface }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300"
                  style={{ backgroundColor: "rgba(124, 92, 255, 0.12)", color: BRAND.accent }}
                >
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-display text-xl tracking-tight" style={{ color: BRAND.text }}>
                  {servicio.title}
                </h3>
                <p className="mt-3 text-[14px] font-light leading-relaxed" style={{ color: BRAND.mute }}>
                  {servicio.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   Planes y Precios
   ────────────────────────────────────────────────────────────── */
const planes = [
  {
    nombre: "Esencial",
    precio: "$499",
    periodo: "proyecto único",
    descripcion: "Ideal para presencia digital simple y efectiva.",
    features: [
      "Landing page o sitio de hasta 5 secciones",
      "Diseño UI a medida",
      "Optimización SEO básica",
      "Entrega en 2-3 semanas",
    ],
    destacado: false,
  },
  {
    nombre: "Profesional",
    precio: "$1,499",
    periodo: "proyecto único",
    descripcion: "Para negocios en crecimiento que necesitan más potencia.",
    features: [
      "Sitio web o app multi-página",
      "Sistema de diseño completo",
      "Integraciones y automatizaciones",
      "SEO avanzado + analítica",
      "Soporte por 30 días incluido",
    ],
    destacado: true,
  },
  {
    nombre: "Empresarial",
    precio: "A medida",
    periodo: "cotización personalizada",
    descripcion: "Soluciones complejas, productos a escala y equipos dedicados.",
    features: [
      "Producto digital a medida",
      "Arquitectura escalable",
      "Automatización con IA",
      "Mantenimiento y soporte continuo",
      "Equipo dedicado",
    ],
    destacado: false,
  },
];

function PricingSection() {
  return (
    <section id="planes" className="relative w-full px-6 py-24 lg:py-32" style={{ backgroundColor: BRAND.surface }}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="inline-block text-[10px] font-light uppercase tracking-[0.45em]"
            style={{ color: BRAND.accent2 }}
          >
            — Inversión
          </span>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: BRAND.text }}>
            Planes claros, sin sorpresas
          </h2>
          <p className="mt-6 text-[15px] font-light leading-relaxed" style={{ color: BRAND.mute }}>
            Elige el plan que se ajuste a tu etapa. Todos incluyen
            acompañamiento directo con el equipo.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {planes.map((plan) => (
            <div
              key={plan.nombre}
              className="relative flex flex-col rounded-2xl border p-8"
              style={{
                borderColor: plan.destacado ? BRAND.accent2 : BRAND.border,
                backgroundColor: BRAND.bg,
              }}
            >
              {plan.destacado && (
                <span
                  className="absolute -top-3 left-8 rounded-full px-4 py-1 text-[10px] font-medium uppercase tracking-[0.25em]"
                  style={{ backgroundColor: BRAND.accent2, color: BRAND.bg }}
                >
                  Más popular
                </span>
              )}

              <h3 className="font-display text-2xl tracking-tight" style={{ color: BRAND.text }}>
                {plan.nombre}
              </h3>
              <p className="mt-2 text-[14px] font-light leading-relaxed" style={{ color: BRAND.mute }}>
                {plan.descripcion}
              </p>

              <div className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-4xl" style={{ color: BRAND.text }}>
                  {plan.precio}
                </span>
                <span className="text-[12px] font-light uppercase tracking-[0.2em]" style={{ color: BRAND.mute }}>
                  {plan.periodo}
                </span>
              </div>

              <ul className="mt-8 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-[14px] font-light" style={{ color: BRAND.text }}>
                    <Check size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" style={{ color: BRAND.accent2 }} />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className="mt-10 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-[12px] font-medium uppercase tracking-[0.3em] transition-transform duration-300 hover:-translate-y-0.5"
                style={
                  plan.destacado
                    ? { backgroundColor: BRAND.accent2, color: BRAND.bg }
                    : { backgroundColor: "transparent", color: BRAND.text, border: `1px solid ${BRAND.border}` }
                }
              >
                Empezar
                <ArrowRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   Portafolio
   ────────────────────────────────────────────────────────────── */
const portafolio = [
  {
    id: "ecommerce-aurora",
    title: "Aurora Studio",
    category: "E-commerce",
    description: "Tienda online de moda con checkout optimizado y +40% en conversión.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    href: "#",
  },
  {
    id: "saas-flowbit",
    title: "Flowbit",
    category: "Producto SaaS",
    description: "Plataforma de automatización con dashboard a medida y onboarding guiado.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    href: "#",
  },
  {
    id: "branding-nuvo",
    title: "Nuvo",
    category: "Branding Digital",
    description: "Identidad visual completa y guía de marca para fintech emergente.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
    href: "#",
  },
  {
    id: "app-pulse",
    title: "Pulse Health",
    category: "App Móvil",
    description: "App de bienestar con seguimiento de hábitos y notificaciones inteligentes.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    href: "#",
  },
];

function PortfolioSection() {
  return (
    <section id="portafolio" className="relative w-full px-6 py-24 lg:py-32" style={{ backgroundColor: BRAND.bg }}>
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span
            className="inline-block text-[10px] font-light uppercase tracking-[0.45em]"
            style={{ color: BRAND.accent2 }}
          >
            — Casos de éxito
          </span>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: BRAND.text }}>
            Resultados que hablan por sí solos
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {portafolio.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0c12] via-[#0b0c12]/50 to-transparent" />

              <span
                className="absolute left-6 top-6 rounded-full px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.3em]"
                style={{ backgroundColor: "rgba(124, 92, 255, 0.85)", color: BRAND.text }}
              >
                {item.category}
              </span>

              <div className="relative p-6 lg:p-8">
                <h3 className="font-display text-2xl tracking-tight text-[#f5f6fb] lg:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-[13px] font-light leading-relaxed text-[#f5f6fb]/75">
                  {item.description}
                </p>
                <div
                  className="mt-5 inline-flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.4em] transition-all duration-300 group-hover:gap-3"
                  style={{ color: BRAND.accent2 }}
                >
                  Ver caso
                  <ArrowUpRight size={14} strokeWidth={1.25} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   Contacto + Footer
   ────────────────────────────────────────────────────────────── */
function ContactSection() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    proyecto: "",
    mensaje: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Solicitud recibida:", form);
  };

  const fieldBase =
    "w-full bg-transparent px-0 py-4 text-[15px] tracking-wide text-[#f5f6fb] placeholder:text-[#f5f6fb]/35 border-0 border-b transition-all duration-500 outline-none focus:outline-none";
  const fieldBorder = { borderBottomColor: BRAND.border } as const;

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderBottomColor = BRAND.accent;
  };
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderBottomColor = BRAND.border;
  };

  return (
    <section
      id="contacto"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: BRAND.surface, color: BRAND.text }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${BRAND.accent}, transparent)` }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 py-28 lg:grid-cols-12 lg:gap-20 lg:py-36">
        <div className="lg:col-span-5">
          <span className="inline-block text-[11px] font-light uppercase tracking-[0.35em]" style={{ color: BRAND.accent2 }}>
            — Hablemos de tu proyecto
          </span>

          <h2 className="mt-8 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl" style={{ color: BRAND.text }}>
            Construyamos tu próximo
            <br />
            <span style={{ color: BRAND.accent }}>producto digital.</span>
          </h2>

          <p className="mt-8 max-w-md text-[15px] font-light leading-relaxed" style={{ color: BRAND.mute }}>
            Cuéntanos qué necesitas y te responderemos en menos de 24 horas
            con una propuesta clara y sin compromiso.
          </p>

          <div className="mt-14 space-y-6">
            <ContactRow icon={Phone} label="+34 911 22 11 22" />
            <ContactRow icon={Mail} label="hola@1122studio.com" />
            <ContactRow icon={MapPin} label="Remoto · Madrid, España" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 lg:pl-10" noValidate>
          <div className="grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2">
            <FormField
              label="Nombre completo"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className={fieldBase}
              style={fieldBorder}
              onFocus={onFocus}
              onBlur={onBlur}
            />
            <FormField
              label="Correo electrónico"
              name="correo"
              type="email"
              value={form.correo}
              onChange={handleChange}
              className={fieldBase}
              style={fieldBorder}
              onFocus={onFocus}
              onBlur={onBlur}
            />

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-light uppercase tracking-[0.3em]" style={{ color: BRAND.mute }} htmlFor="proyecto">
                Tipo de proyecto
              </label>
              <select
                id="proyecto"
                name="proyecto"
                value={form.proyecto}
                onChange={handleChange}
                className={`${fieldBase} appearance-none [&>option]:text-black`}
                style={fieldBorder}
                onFocus={onFocus}
                onBlur={onBlur}
              >
                <option value="">Selecciona una opción…</option>
                <option value="web">Sitio web o landing page</option>
                <option value="app">Aplicación web o móvil</option>
                <option value="branding">Branding digital</option>
                <option value="automatizacion">Automatización & IA</option>
                <option value="marketing">Marketing digital</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-light uppercase tracking-[0.3em]" style={{ color: BRAND.mute }} htmlFor="mensaje">
                Cuéntanos sobre tu proyecto
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                value={form.mensaje}
                onChange={handleChange}
                placeholder="Describe brevemente tu idea, objetivos y plazos…"
                className={`${fieldBase} resize-none`}
                style={fieldBorder}
                onFocus={onFocus}
                onBlur={onBlur}
              />
            </div>
          </div>

          <button
            type="submit"
            className="group mt-14 inline-flex items-center gap-4 rounded-full px-10 py-5 text-[11px] font-medium uppercase tracking-[0.35em] transition-transform duration-300 hover:-translate-y-0.5"
            style={{ backgroundColor: BRAND.accent, color: BRAND.bg }}
          >
            Enviar solicitud
            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </form>
      </div>

      <Footer />
    </section>
  );
}

function ContactRow({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center gap-4 text-[14px] font-light" style={{ color: BRAND.text }}>
      <span
        className="flex h-9 w-9 items-center justify-center rounded-full"
        style={{ backgroundColor: "rgba(124, 92, 255, 0.12)", color: BRAND.accent }}
      >
        <Icon size={15} strokeWidth={1.25} />
      </span>
      {label}
    </div>
  );
}

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  className,
  style,
  onFocus,
  onBlur,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  className?: string;
  style?: React.CSSProperties;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-[10px] font-light uppercase tracking-[0.3em]" style={{ color: BRAND.mute }}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={className}
        style={style}
        autoComplete="off"
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: BRAND.border }}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-14 lg:flex-row lg:justify-between lg:gap-0">
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl tracking-[0.05em]" style={{ color: BRAND.accent }}>
            1122
          </span>
          <span className="text-[10px] font-light uppercase tracking-[0.4em]" style={{ color: BRAND.mute }}>
            Studio
          </span>
        </div>

        <div className="flex items-center gap-8">
          {[
            { Icon: Instagram, href: "#" },
            { Icon: Linkedin, href: "#" },
            { Icon: Github, href: "#" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="transition-colors duration-300"
              style={{ color: "rgba(245, 246, 251, 0.55)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = BRAND.accent2)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245, 246, 251, 0.55)")}
              aria-label="Red social"
            >
              <Icon size={16} strokeWidth={1.25} />
            </a>
          ))}
        </div>

        <p className="text-[10px] font-light uppercase tracking-[0.3em]" style={{ color: BRAND.mute }}>
          © {new Date().getFullYear()} 1122 Studio · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────
   Página principal — 1122 STUDIO
   ────────────────────────────────────────────────────────────── */
export default function DigitalServicesPage() {
  useEffect(() => {
    document.title = "1122 STUDIO · Servicios y Productos Digitales";
  }, []);

  return (
    <main
      className="relative min-h-screen w-full overflow-x-hidden font-light antialiased"
      style={{ backgroundColor: BRAND.bg, color: BRAND.text }}
    >
      <NavBar />
      <HeroSection />
      <ServicesSection />
      <PricingSection />
      <PortfolioSection />
      <ContactSection />
    </main>
  );
}
