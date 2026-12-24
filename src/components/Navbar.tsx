import { useEffect, useState } from "react";
import { Menu, X, Code2, Terminal } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const checkScroll = () => {
      rafId = 0;
      setScrolled(window.scrollY > 40);
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(checkScroll);
    };

    checkScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,border-color] duration-300 ${
        scrolled
          ? "bg-[#150d09]/90 backdrop-blur-md border-b border-amber-900/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-6 flex items-center justify-between"
      >
        <a
          href="#hero"
          className="flex items-center gap-2 font-display font-bold text-lg text-amber-50 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#150d09]"
          aria-label="Otabek Haydarov - Home"
        >
          <Code2 aria-hidden="true" className="w-6 h-6 text-[#f07f3c]" />
          <span>
            OH<span className="text-[#f07f3c]">.</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-amber-100/80 hover:text-[#f07f3c] transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#150d09]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/playground.html"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#21140e]/80 text-[#ffd2a8] border border-amber-900/40 text-xs font-mono font-medium hover:border-[#f07f3c]/50 hover:text-white transition-colors duration-200 btn-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#150d09]"
          >
            <Terminal
              aria-hidden="true"
              className="w-3.5 h-3.5 text-[#f07f3c]"
            />
            <span>Live Playground</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-[#f07f3c]/10 text-[#f07f3c] border border-[#f07f3c]/30 text-sm font-medium hover:bg-[#f07f3c]/20 transition-colors duration-200 btn-interactive btn-cta-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#150d09]"
          >
            Let's talk
          </a>
        </div>

        <button
          type="button"
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-amber-100 p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#150d09]"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-menu"
        >
          {open ? (
            <X aria-hidden="true" className="w-6 h-6" />
          ) : (
            <Menu aria-hidden="true" className="w-6 h-6" />
          )}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-[#150d09]/98 backdrop-blur-xl border-t border-amber-900/30 px-6 py-5 shadow-2xl"
        >
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-base font-medium text-amber-100/80 hover:text-[#f07f3c] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 mt-3 border-t border-amber-900/30 space-y-2.5">
            <a
              href="/playground.html"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#21140e] border border-amber-900/40 text-[#ffd2a8] font-mono font-medium text-xs btn-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c]"
            >
              <Terminal aria-hidden="true" className="w-4 h-4 text-[#f07f3c]" />
              <span>Launch Live Playground</span>
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#f07f3c] text-white font-semibold text-sm shadow-lg shadow-orange-500/25 btn-interactive btn-cta-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd2a8]"
            >
              Let's talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
