import { useState, useRef, useEffect } from "react";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  FileDown,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

const resumeOptions = [
  {
    code: "en",
    label: "English",
    badge: "EN",
    flag: "🇬🇧",
    description: "Standard International CV",
    url: "/resume-en.pdf",
    fileName: "Otabek_Haydarov_Resume_EN.pdf",
  },
  {
    code: "ru",
    label: "Русский",
    badge: "RU",
    flag: "🇷🇺",
    description: "Резюме на русском языке",
    url: "/resume-ru.pdf",
    fileName: "Otabek_Haydarov_Resume_RU.pdf",
  },
  {
    code: "uz",
    label: "Oʻzbekcha",
    badge: "UZ",
    flag: "🇺🇿",
    description: "Oʻzbek tilidagi rezyume",
    url: "/resume-uz.pdf",
    fileName: "Otabek_Haydarov_Resume_UZ.pdf",
  },
];

export default function Hero() {
  const { data } = usePortfolio();
  const { profile } = data;
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isResumeOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        resumeRef.current &&
        !resumeRef.current.contains(event.target as Node)
      ) {
        setIsResumeOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsResumeOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isResumeOpen]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* Animated blobs - Quyosh shafaqi warm sunset glow */}
      <div
        aria-hidden="true"
        className="blob w-96 h-96 bg-[#f07f3c] top-20 -left-20 animate-float"
      />
      <div
        aria-hidden="true"
        className="blob w-80 h-80 bg-[#ea580c] bottom-10 right-0 animate-float"
        style={{ animationDelay: "2s" }}
      />
      <div
        aria-hidden="true"
        className="blob w-72 h-72 bg-[#7a3518] top-1/3 right-1/4 animate-float"
        style={{ animationDelay: "4s" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-24 pb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#21140e]/70 border border-amber-900/40 text-xs text-[#ffd2a8] mb-8 backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#f07f3c] animate-pulse"
          />
          Available for new opportunities
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl leading-[1.08] mb-6 text-white">
          {profile.name.split(" ")[0]}
          <br />
          <span className="bg-gradient-to-r from-[#f07f3c] via-[#ffd2a8] to-[#f07f3c] bg-clip-text text-transparent">
            {profile.name.split(" ").slice(1).join(" ")}
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-amber-100 font-medium mb-4">
          {profile.title}
        </p>
        <p className="text-sm sm:text-base md:text-lg text-amber-200/80 max-w-2xl mx-auto mb-8 leading-relaxed">
          {profile.tagline}
        </p>

        {/* Primary CTA Buttons (Mobile Full Width / Desktop Row) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-8 w-full max-w-sm sm:max-w-none mx-auto">
          {/* Resume Language Dropdown */}
          <div ref={resumeRef} className="relative w-full sm:w-auto">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsResumeOpen((prev) => !prev)}
              aria-expanded={isResumeOpen}
              aria-haspopup="menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#ea580c] to-[#f07f3c] text-white font-semibold text-sm hover:opacity-95 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-opacity group btn-interactive btn-cta-glow text-center cursor-pointer"
            >
              <FileDown
                className="w-4 h-4 group-hover:translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
              <span>Download CV / Resume</span>
              <ChevronDown
                aria-hidden="true"
                className={`w-4 h-4 transition-transform duration-200 ${
                  isResumeOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isResumeOpen && (
              <div
                className="absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#1c0f09]/95 backdrop-blur-xl border border-amber-900/40 p-2 shadow-2xl shadow-black/80 z-50"
                role="menu"
              >
                <div className="px-3 py-2 border-b border-amber-900/30 mb-1 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-200/75">
                    Select CV Language
                  </span>
                  <span className="text-[10px] text-[#f07f3c] font-mono font-bold">
                    PDF
                  </span>
                </div>
                <div className="space-y-1">
                  {resumeOptions.map((opt) => (
                    <a
                      key={opt.code}
                      href={opt.url}
                      download={opt.fileName}
                      onClick={() => setIsResumeOpen(false)}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/10 active:bg-white/15 transition-colors group/item"
                      role="menuitem"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 rounded-lg bg-white/5 border border-amber-900/40 flex items-center justify-center text-base shrink-0 group-hover/item:border-[#f07f3c]/40 group-hover/item:bg-[#f07f3c]/10 transition-colors"
                        >
                          {opt.flag}
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-white group-hover/item:text-[#ffd2a8] transition-colors">
                              {opt.label}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-amber-200/75">
                              {opt.badge}
                            </span>
                          </div>
                          <p className="text-xs text-amber-200/75 leading-tight">
                            {opt.description}
                          </p>
                        </div>
                      </div>
                      <FileDown
                        aria-hidden="true"
                        className="w-4 h-4 text-amber-200/60 group-hover/item:text-[#f07f3c] shrink-0 transition-colors"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/5 border border-amber-900/40 text-amber-100 font-medium text-sm hover:text-white hover:bg-white/10 hover:border-[#f07f3c]/40 transition-colors btn-interactive text-center"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 text-[#f07f3c]" aria-hidden="true" />
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-xl bg-white/5 border border-amber-900/40 flex items-center justify-center text-amber-200/80 hover:text-[#f07f3c] hover:border-[#f07f3c]/40 hover:bg-[#f07f3c]/10 transition-colors duration-200 btn-interactive"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-xl bg-white/5 border border-amber-900/40 flex items-center justify-center text-amber-200/80 hover:text-[#f07f3c] hover:border-[#f07f3c]/40 hover:bg-[#f07f3c]/10 transition-colors duration-200 btn-interactive"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="w-11 h-11 rounded-xl bg-white/5 border border-amber-900/40 flex items-center justify-center text-amber-200/80 hover:text-[#f07f3c] hover:border-[#f07f3c]/40 hover:bg-[#f07f3c]/10 transition-colors duration-200 btn-interactive"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-amber-200/75">
          <MapPin className="w-4 h-4 text-[#f07f3c]" aria-hidden="true" />
          {profile.location}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-11 h-11 inline-flex items-center justify-center text-amber-200/75 hover:text-[#f07f3c] transition-colors btn-interactive rounded-full"
        aria-label="Scroll down to About section"
      >
        <ArrowDown className="w-6 h-6 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
