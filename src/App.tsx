import { useState, type FormEvent } from "react";
import {
  Home,
  Building2,
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Facebook,
  ArrowUpRight,
} from "lucide-react";

import { NavBar } from "@/components/ui/tubelight-navbar";
import { IntroAnimation } from "@/components/ui/scroll-morph-hero";
import { Gallery4 } from "@/components/ui/gallery4";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

/* ──────────────────────────────────────────────────────────────
   Tokens de marca — 11 22 LIVING
   ────────────────────────────────────────────────────────────── */
const BRAND = {
  alabaster: "#fbfbf9",
  carbon: "#1c1b18",
  gold: "#bfa37a",
  goldSoft: "rgba(191, 163, 122, 0.35)",
  goldGhost: "rgba(191, 163, 122, 0.12)",
  mute: "rgba(251, 251, 249, 0.6)",
} as const;

/* ──────────────────────────────────────────────────────────────
   Navegación principal
   ────────────────────────────────────────────────────────────── */
const navItems = [
  { name: "Inicio", url: "#inicio", icon: Home },
  { name: "Residencias", url: "#residencias", icon: Building2 },
  { name: "Testimonios", url: "#testimonios", icon: MessageSquare },
  { name: "Contacto", url: "#contacto", icon: Mail },
];

/* ──────────────────────────────────────────────────────────────
   Residencias curadas — Gallery4
   ────────────────────────────────────────────────────────────── */
const residencias = [
  {
    id: "villa-champana",
    title: "Villa Champaña",
    description:
      "Una pieza arquitectónica de líneas puras envuelta en travertino romano y vidrio templado, con jardines escultóricos diseñados por un paisajista milanés. Privacidad absoluta sobre 2.400 m² de terreno frente al mar.",
    href: "#villa-champana",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "residencia-alabastro",
    title: "Residencia Alabastro",
    description:
      "Volumen monolítico bañado en piedra alabastro y robles europeos seleccionados a mano. Cocina firmada por Boffi, climatización geotérmica y galería privada para colección de arte contemporáneo.",
    href: "#residencia-alabastro",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "penthouse-lumina",
    title: "Penthouse Lumina",
    description:
      "Ático de doble altura con vistas panorámicas de 270°, ascensor privado directo a la residencia y terraza infinita con piscina escultórica. Acabados en latón cepillado y mármol Calacatta Oro.",
    href: "#penthouse-lumina",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "casa-meridiana",
    title: "Casa Meridiana",
    description:
      "Retiro arquitectónico de inspiración japonesa enclavado entre olivos centenarios. Pabellones independientes, onsen privado de basalto negro y un estudio de meditación abierto al horizonte.",
    href: "#casa-meridiana",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "torre-veladura",
    title: "Torre Veladura",
    description:
      "Residencia vertical de 600 m² en planta única, con doble exposición a la bahía. Carpinterías minimalistas, suelos de madera escandinava y servicio de conserjería privado las 24 horas.",
    href: "#torre-veladura",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
  },
];

/* ──────────────────────────────────────────────────────────────
   Testimonios — AnimatedTestimonials
   ────────────────────────────────────────────────────────────── */
const testimonios = [
  {
    quote:
      "Adquirir con 11 22 LIVING fue una experiencia silenciosa, precisa y profundamente respetuosa. Comprendieron mi necesidad de discreción y entregaron una residencia que excede cualquier estándar que conociera.",
    name: "Elena Castelló",
    designation: "Coleccionista privada — Madrid",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
  },
  {
    quote:
      "He invertido en propiedades en seis países y nunca había encontrado un equipo que entendiera el patrimonio como un acto cultural. Cada detalle, desde la curaduría hasta la firma, fue impecable.",
    name: "Mathias Lindqvist",
    designation: "Family Office — Zúrich",
    src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
  },
  {
    quote:
      "La atención al detalle no es un eslogan en 11 22 LIVING: es disciplina. Tres años después, la residencia conserva el mismo aura del primer día. Esto es excelencia sostenida en el tiempo.",
    name: "Adriana Vasconcellos",
    designation: "Arquitecta y propietaria — São Paulo",
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80",
  },
];

const trustedCompanies = [
  "Studio KO",
  "Vincent Van Duysen",
  "Tadao Ando Architects",
  "Patricia Urquiola",
  "John Pawson",
  "Foster + Partners",
];

/* ──────────────────────────────────────────────────────────────
   Sección de Contacto
   ────────────────────────────────────────────────────────────── */
function ContactSection() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    mensaje: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Solicitud recibida:", form);
  };

  const fieldBase =
    "w-full bg-transparent px-0 py-4 text-[15px] tracking-wide text-[#fbfbf9] placeholder:text-[#fbfbf9]/35 border-0 border-b transition-all duration-500 outline-none focus:outline-none";
  const fieldBorder = { borderBottomColor: BRAND.goldSoft } as const;

  return (
    <section
      id="contacto"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: BRAND.carbon, color: BRAND.alabaster }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${BRAND.gold}, transparent)`,
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 py-28 lg:grid-cols-12 lg:gap-20 lg:py-36">
        {/* Columna editorial */}
        <div className="lg:col-span-5">
          <span
            className="inline-block text-[11px] font-light uppercase tracking-[0.35em]"
            style={{ color: BRAND.gold }}
          >
            — Atención Privada
          </span>

          <h2 className="mt-8 font-serif text-4xl leading-[1.05] tracking-tight text-[#fbfbf9] sm:text-5xl lg:text-6xl">
            Conversemos con
            <br />
            <span className="italic" style={{ color: BRAND.gold }}>
              discreción.
            </span>
          </h2>

          <p className="mt-8 max-w-md text-[15px] font-light leading-relaxed text-[#fbfbf9]/65">
            Atendemos un número limitado de solicitudes cada trimestre. Cada
            conversación se desarrolla bajo absoluta confidencialidad y es
            recibida personalmente por nuestro consejo curatorial.
          </p>

          <div className="mt-14 space-y-6">
            <ContactRow icon={Phone} label="+34 911 22 11 22" />
            <ContactRow icon={Mail} label="atencion@1122living.com" />
            <ContactRow
              icon={MapPin}
              label="Paseo de la Castellana, 22 · Madrid"
            />
          </div>
        </div>

        {/* Formulario */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 lg:pl-10"
          noValidate
        >
          <div className="grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2">
            <FormField
              label="Nombre completo"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className={fieldBase}
              style={fieldBorder}
            />
            <FormField
              label="Correo electrónico"
              name="correo"
              type="email"
              value={form.correo}
              onChange={handleChange}
              className={fieldBase}
              style={fieldBorder}
            />
            <div className="sm:col-span-2">
              <FormField
                label="Teléfono de contacto"
                name="telefono"
                type="tel"
                value={form.telefono}
                onChange={handleChange}
                className={fieldBase}
                style={fieldBorder}
              />
            </div>
            <div className="sm:col-span-2">
              <label
                className="block text-[10px] font-light uppercase tracking-[0.3em] text-[#fbfbf9]/45"
                htmlFor="mensaje"
              >
                Su consulta
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                value={form.mensaje}
                onChange={handleChange}
                placeholder="Cuéntenos qué residencia o servicio le interesa…"
                className={`${fieldBase} resize-none`}
                style={fieldBorder}
                onFocus={(e) =>
                  (e.currentTarget.style.borderBottomColor = BRAND.gold)
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderBottomColor = BRAND.goldSoft)
                }
              />
            </div>
          </div>

          <button
            type="submit"
            className="group mt-14 inline-flex items-center gap-4 border px-10 py-5 text-[11px] font-light uppercase tracking-[0.35em] transition-all duration-500 hover:bg-[#bfa37a] hover:text-[#1c1b18]"
            style={{ borderColor: BRAND.gold, color: BRAND.gold }}
          >
            Enviar solicitud privada
            <ArrowUpRight
              size={16}
              strokeWidth={1}
              className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </form>
      </div>

      <Footer />
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   Sub-componentes utilitarios
   ────────────────────────────────────────────────────────────── */
function ContactRow({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <div className="flex items-center gap-4 text-[14px] font-light text-[#fbfbf9]/80">
      <span
        className="flex h-9 w-9 items-center justify-center rounded-full"
        style={{ backgroundColor: BRAND.goldGhost, color: BRAND.gold }}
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
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-[10px] font-light uppercase tracking-[0.3em] text-[#fbfbf9]/45"
      >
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
        onFocus={(e) => (e.currentTarget.style.borderBottomColor = BRAND.gold)}
        onBlur={(e) =>
          (e.currentTarget.style.borderBottomColor = BRAND.goldSoft)
        }
      />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Footer
   ────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: BRAND.goldGhost }}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-14 lg:flex-row lg:justify-between lg:gap-0">
        <div className="flex items-center gap-4">
          <span
            className="font-serif text-3xl tracking-[0.05em]"
            style={{ color: BRAND.gold }}
          >
            11<span className="mx-1 text-[#fbfbf9]/30">|</span>22
          </span>
          <span className="text-[10px] font-light uppercase tracking-[0.4em] text-[#fbfbf9]/50">
            Living
          </span>
        </div>

        <div className="flex items-center gap-8">
          {[
            { Icon: Instagram, href: "#" },
            { Icon: Linkedin, href: "#" },
            { Icon: Facebook, href: "#" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="text-[#fbfbf9]/55 transition-colors duration-300 hover:text-[#bfa37a]"
              aria-label="Red social"
            >
              <Icon size={16} strokeWidth={1.25} />
            </a>
          ))}
        </div>

        <p className="text-[10px] font-light uppercase tracking-[0.3em] text-[#fbfbf9]/40">
          © {new Date().getFullYear()} 11 22 Living · Todos los derechos
          reservados
        </p>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────
   App principal — Orquestador
   ──────────────────────────────────────────────────────────────
   Estrategia de scroll:
   El IntroAnimation gestiona internamente un scroll virtual sobre
   un contenedor con altura calculada (sticky/IntersectionObserver).
   Al renderizarlo como PRIMERA sección de pantalla completa dentro
   del flujo normal del documento, su listener interno solo captura
   eventos mientras está en viewport; al finalizar su progreso,
   libera el control y el scroll nativo del navegador continúa
   fluidamente hacia Residencias → Testimonios → Contacto.
   ────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <main
      className="relative min-h-screen w-full overflow-x-hidden font-light antialiased"
      style={{
        backgroundColor: BRAND.alabaster,
        color: BRAND.carbon,
      }}
    >
      <NavBar items={navItems} />

      {/* HERO — Scroll Morph */}
      <section
        id="inicio"
        className="relative w-full"
        style={{ backgroundColor: BRAND.alabaster }}
      >
        <IntroAnimation
          headline="Arquitectura atemporal. Disciplina sin concesiones."
          scrollLabel="DESLIZA PARA EXPLORAR"
        />
      </section>

      {/* RESIDENCIAS */}
      <section
        id="residencias"
        className="relative w-full py-24 lg:py-32"
        style={{ backgroundColor: BRAND.alabaster }}
      >
        <Gallery4
          title="Residencias Exclusivas"
          description="Una colección curada de propiedades seleccionadas bajo un estricto filtro de permanencia, refinamiento y valor arquitectónico irremplazable."
          items={residencias}
        />
      </section>

      {/* TESTIMONIOS */}
      <section
        id="testimonios"
        className="relative w-full py-24 lg:py-32"
        style={{
          backgroundColor: BRAND.alabaster,
          borderTop: `1px solid ${BRAND.goldGhost}`,
        }}
      >
        <AnimatedTestimonials
          title="La experiencia de nuestros clientes"
          subtitle="Inversión patrimonial · Alta costura inmobiliaria"
          badgeText="Voces de la colección 11 22"
          testimonials={testimonios}
          trustedCompanies={trustedCompanies}
          autoplay
        />
      </section>

      {/* CONTACTO + FOOTER */}
      <ContactSection />
    </main>
  );
}
