import { useMemo } from "react";
import { useReveal } from "@/hooks/useReveal";
import { usePortfolio, type Skill } from "@/context/PortfolioContext";
import type { ProficiencyTier } from "@/data/portfolio";

const categories: Skill["category"][] = [
  "Languages",
  "Data & Analytics",
  "Frameworks",
  "Tools",
];

const categoryIcons: Record<Skill["category"], string> = {
  Languages: "{ }",
  "Data & Analytics": "📊",
  Frameworks: "⚙",
  Tools: "🛠",
};

const tierOrder: Record<ProficiencyTier, number> = {
  Core: 0,
  Proficient: 1,
  Familiar: 2,
};

const tierStyles: Record<
  ProficiencyTier,
  { badge: string; dot: string; description: string }
> = {
  Core: {
    badge: "bg-[#f07f3c]/15 text-[#ffd2a8] border-[#f07f3c]/40",
    dot: "bg-[#f07f3c]",
    description: "Daily production stack",
  },
  Proficient: {
    badge: "bg-amber-500/10 text-amber-100 border-amber-500/30",
    dot: "bg-amber-400",
    description: "Confident project delivery",
  },
  Familiar: {
    badge: "bg-[#3b1b10]/70 text-amber-200/80 border-amber-800/50",
    dot: "bg-amber-200/60",
    description: "Hands-on experience",
  },
};

const tierLegend: ProficiencyTier[] = ["Core", "Proficient", "Familiar"];

function resolveTier(skill: Skill): ProficiencyTier {
  if (
    skill.tier === "Core" ||
    skill.tier === "Proficient" ||
    skill.tier === "Familiar"
  ) {
    return skill.tier;
  }
  const lvl = skill.level ?? 0;
  if (lvl >= 80) return "Core";
  if (lvl >= 45) return "Proficient";
  return "Familiar";
}

export default function Skills() {
  const { ref, visible } = useReveal();
  const { data } = usePortfolio();
  const { skills } = data;

  const grouped = useMemo(() => {
    const map = new Map<
      Skill["category"],
      Array<Skill & { resolvedTier: ProficiencyTier }>
    >();

    for (const cat of categories) {
      const items = skills
        .filter((s) => s.category === cat)
        .map((s) => ({
          ...s,
          resolvedTier: resolveTier(s),
        }))
        .sort(
          (a, b) =>
            tierOrder[a.resolvedTier] - tierOrder[b.resolvedTier] ||
            (b.level ?? 0) - (a.level ?? 0),
        );
      map.set(cat, items);
    }

    return map;
  }, [skills]);

  return (
    <section id="skills" className="relative py-28 px-6 bg-[#1c0f09]">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto reveal ${visible ? "is-visible" : ""}`}
      >
        <p className="text-[#f07f3c] font-display font-semibold text-sm tracking-widest uppercase mb-3">
          Skills
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
            Tools I use to build and analyze
          </h2>

          <div
            className="flex flex-wrap items-center gap-2.5"
            aria-label="Proficiency tier legend"
          >
            {tierLegend.map((tier) => (
              <span
                key={tier}
                title={tierStyles[tier].description}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${tierStyles[tier].badge}`}
              >
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full ${tierStyles[tier].dot}`}
                />
                <span>{tier}</span>
              </span>
            ))}
          </div>
        </div>

        {!skills || skills.length === 0 ? (
          <div className="rounded-2xl bg-[#21140e]/60 border border-amber-900/40 p-10 text-center max-w-xl mx-auto">
            <p className="font-display font-semibold text-lg text-white mb-2">
              Skills are being updated
            </p>
            <p className="text-sm text-amber-200/75">
              Technologies and proficiency tiers will appear here shortly.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((cat, idx) => {
              const catSkills = grouped.get(cat) ?? [];
              if (catSkills.length === 0) return null;

              return (
                <div
                  key={cat}
                  className="interactive-card p-6 rounded-2xl bg-[#21140e]/60 border border-amber-900/40"
                  style={{ "--card-idx": idx } as React.CSSProperties}
                >
                  <h3 className="flex items-center gap-2.5 font-display font-semibold text-lg text-amber-100 mb-5">
                    <span
                      aria-hidden="true"
                      className="p-1.5 rounded-lg bg-[#f07f3c]/10 border border-[#f07f3c]/25 text-[#f07f3c] text-sm"
                    >
                      {categoryIcons[cat]}
                    </span>
                    <span>{cat}</span>
                  </h3>

                  <ul className="flex flex-wrap gap-2.5" role="list">
                    {catSkills.map((skill) => {
                      const style = tierStyles[skill.resolvedTier];
                      return (
                        <li
                          key={skill.name}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#150d09]/80 border border-amber-900/40 hover:border-[#f07f3c]/40 transition-colors"
                        >
                          <span className="text-sm font-medium text-amber-50">
                            {skill.name}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-mono font-medium ${style.badge}`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-1.5 h-1.5 rounded-full ${style.dot}`}
                            />
                            {skill.resolvedTier}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
