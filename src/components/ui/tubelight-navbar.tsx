import { useEffect, useState, type ComponentType } from "react";

export type NavItem = {
  name: string;
  url: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
};

interface NavBarProps {
  items: NavItem[];
  className?: string;
}

export function NavBar({ items, className = "" }: NavBarProps) {
  const [active, setActive] = useState<string>(items[0]?.name ?? "");
  const [scrolled, setScrolled] = useState(false);

  /* Sombra/blur cuando la página se desplaza */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy: detectar sección visible */
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    items.forEach((item) => {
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
  }, [items]);

  return (
    <div
      className={`fixed left-1/2 top-6 z-50 -translate-x-1/2 transition-all duration-500 ${className}`}
    >
      <nav
        className={`flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "border-[#bfa37a]/25 bg-[#fbfbf9]/85 shadow-[0_8px_32px_-12px_rgba(28,27,24,0.18)]"
            : "border-[#bfa37a]/15 bg-[#fbfbf9]/55"
        }`}
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.name;
          return (
            <a
              key={item.name}
              href={item.url}
              onClick={() => setActive(item.name)}
              className={`relative cursor-pointer rounded-full px-5 py-2 text-[12px] font-light tracking-[0.18em] transition-colors duration-300 ${
                isActive
                  ? "text-[#1c1b18]"
                  : "text-[#1c1b18]/60 hover:text-[#1c1b18]"
              }`}
            >
              <span className="hidden uppercase md:inline">{item.name}</span>
              <Icon size={16} strokeWidth={1.25} className="md:hidden" />

              {/* Tubelight glow */}
              {isActive && (
                <span className="absolute inset-0 -z-10 rounded-full bg-[#bfa37a]/15">
                  <span className="absolute -top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-[#bfa37a]">
                    <span className="absolute -top-2 -left-2 h-6 w-14 rounded-full bg-[#bfa37a]/40 blur-md" />
                    <span className="absolute -top-1 left-0 h-6 w-10 rounded-full bg-[#bfa37a]/40 blur-md" />
                    <span className="absolute top-0 left-2 h-4 w-6 rounded-full bg-[#bfa37a]/40 blur-sm" />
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
