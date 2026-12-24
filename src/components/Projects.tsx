import { ExternalLink, Github, Terminal } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { usePortfolio } from "@/context/PortfolioContext";

const getLivePlaygroundUrl = (title: string, defaultLink: string) => {
  const lower = title.toLowerCase();
  if (lower.includes("brazilian") || lower.includes("olist")) {
    return "/playground.html?project=olist";
  }
  if (lower.includes("commerce") || lower.includes("profitability")) {
    return "/playground.html?project=ecommerce";
  }
  if (
    lower.includes("electric") ||
    lower.includes("vehicle") ||
    lower.includes("ev")
  ) {
    return "/playground.html?project=ev";
  }
  return defaultLink;
};

const getProjectGridClass = (count: number) => {
  if (count === 1) {
    return "max-w-xl mx-auto";
  }
  if (count === 2) {
    return "grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 lg:gap-8";
  }
  return "grid md:grid-cols-2 lg:grid-cols-3 gap-6";
};

export default function Projects() {
  const { ref, visible } = useReveal();
  const { data } = usePortfolio();
  const { projects } = data;

  return (
    <section id="projects" className="relative py-28 px-6">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto reveal ${visible ? "is-visible" : ""}`}
      >
        <p className="text-[#f07f3c] font-display font-semibold text-sm tracking-widest uppercase mb-3 text-center sm:text-left">
          Projects & Live Playground
        </p>
        <h2 className="font-display font-bold text-3xl md:text-4xl mb-6 text-white text-center sm:text-left">
          Selected work & Sandbox
        </h2>

        {/* Live Playground Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 p-5 rounded-2xl bg-[#21140e]/60 border border-amber-900/40 backdrop-blur-sm max-w-4xl mx-auto lg:max-w-none">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#f07f3c]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#f07f3c] animate-pulse"
              />
              <span>Interactive SQL & Data Workbench Available</span>
            </div>
            <p className="text-sm text-amber-200/80 max-w-2xl leading-relaxed">
              Every project now includes an interactive{" "}
              <strong className="text-[#ffd2a8]">Live Playground</strong> — run
              PostgreSQL queries, explore unit economics, and inspect key
              metrics directly in your browser.
            </p>
          </div>
          <a
            href="/playground.html"
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#ea580c] to-[#f07f3c] text-white font-semibold text-xs shadow-lg shadow-orange-500/25 hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#150d09] btn-interactive btn-cta-glow shrink-0"
          >
            <Terminal className="w-4 h-4" aria-hidden="true" />
            <span>Launch Live Playground</span>
            <ExternalLink
              className="w-3.5 h-3.5 opacity-80"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Dynamic Project Grid Alignment based on project count */}
        {projects.length === 0 ? (
          <div className="rounded-2xl bg-[#21140e]/60 border border-amber-900/40 p-10 text-center max-w-xl mx-auto">
            <p className="font-display font-semibold text-lg text-white mb-2">
              No projects published yet
            </p>
            <p className="text-sm text-amber-200/75">
              New analytics case studies and interactive sandboxes are on the
              way. Check back soon or explore the Live Playground above.
            </p>
          </div>
        ) : (
          <div className={getProjectGridClass(projects.length)}>
            {projects.map((p, idx) => {
              const liveUrl = getLivePlaygroundUrl(p.title, p.link);
              const isPlayground = liveUrl.includes("playground.html");

              return (
                <article
                  key={p.id || p.title}
                  className="interactive-card group relative rounded-2xl bg-[#21140e]/60 border border-amber-900/40 p-6 sm:p-7 flex flex-col justify-between"
                  style={{ "--card-idx": idx } as React.CSSProperties}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        aria-hidden="true"
                        className="w-11 h-11 rounded-xl bg-[#27170f] border border-amber-900/40 flex items-center justify-center text-2xl shadow-inner"
                      >
                        {p.emoji}
                      </span>
                      {isPlayground && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-[#f07f3c]/15 text-[#ffd2a8] border border-[#f07f3c]/30">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#f07f3c] animate-pulse"
                          />
                          Playground
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-[#f07f3c] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-amber-200/75 leading-relaxed mb-5">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-[#3b1b10]/60 border border-amber-900/40 text-xs text-amber-200/80 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-amber-900/30">
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View live demo of ${p.title}`}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-sm text-amber-200/80 hover:text-[#f07f3c] transition-colors px-3 py-2 rounded-lg bg-white/[0.03] border border-amber-900/40 hover:border-[#f07f3c]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#21140e] btn-interactive"
                    >
                      <ExternalLink
                        className="w-4 h-4 text-[#f07f3c]"
                        aria-hidden="true"
                      />
                      <span>Live {isPlayground ? "Sandbox" : "Demo"}</span>
                    </a>
                    {liveUrl.includes("project=olist") && (
                      <a
                        href="/olist-slides.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View 20-slide presentation of ${p.title}`}
                        className="inline-flex items-center gap-1.5 min-h-[40px] text-sm text-amber-200/80 hover:text-[#f07f3c] transition-colors px-3 py-2 rounded-lg bg-white/[0.03] border border-amber-900/40 hover:border-[#f07f3c]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#21140e] btn-interactive"
                      >
                        <ExternalLink
                          className="w-3.5 h-3.5 text-[#ffd2a8]"
                          aria-hidden="true"
                        />{" "}
                        Slides
                      </a>
                    )}
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code of ${p.title}`}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-sm text-amber-200/80 hover:text-[#f07f3c] transition-colors px-3 py-2 rounded-lg bg-white/[0.03] border border-amber-900/40 hover:border-[#f07f3c]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f07f3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#21140e] btn-interactive"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" /> Code
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
