import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import logo from "@/assets/congespro-logo.asset.json";
import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/site";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-deep/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-navy-deep/85 backdrop-blur"
      }`}
    >
      <div className="container-x flex h-18 items-center justify-between py-3">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="h-11 w-11 rounded-md bg-white/95 p-1 shadow-sm">
            <img src={logo.url} alt="CONGESPRO" className="h-full w-full object-contain" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-white font-display font-bold text-base tracking-wide">CONGESPRO</span>
            <span className="text-white/60 text-[10px] uppercase tracking-[0.18em]">Constructora & Proyectos</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 text-sm font-medium transition ${
                  isActive ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-copper rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-md bg-copper px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-copper/30 transition hover:bg-copper-bright"
          >
            <MessageCircle className="h-4 w-4" />
            Cotizar Proyecto
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white"
            aria-label="Menú"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden bg-navy-deep border-t border-white/10 transition-[max-height] duration-300 ${
          open ? "max-h-[480px]" : "max-h-0"
        }`}
      >
        <div className="container-x py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-3 py-3 text-sm font-medium text-white/85 hover:text-copper border-b border-white/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-copper px-5 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" /> Cotizar Proyecto
          </a>
        </div>
      </div>
    </header>
  );
}
