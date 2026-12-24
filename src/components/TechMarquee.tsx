const tech = [
  "Python",
  "TypeScript",
  "React",
  "SQL",
  "Pandas",
  "Tableau",
  "Node.js",
  "FastAPI",
  "PostgreSQL",
  "scikit-learn",
  "Power BI",
  "Git",
  "NumPy",
  "Tailwind",
];

const renderTrackItems = (prefix: string) =>
  tech.map((t) => (
    <span
      key={`${prefix}-${t}`}
      className="mx-6 font-display font-semibold text-lg text-amber-200/70 hover:text-amber-100 transition-colors cursor-default"
    >
      {t}
      <span aria-hidden="true" className="text-[#f07f3c]/50 ml-6">
        /
      </span>
    </span>
  ));

const primaryTrackItems = renderTrackItems("primary");
const duplicateTrackItems = renderTrackItems("duplicate");

export default function TechMarquee() {
  return (
    <div className="relative overflow-hidden py-8 border-y border-amber-900/30 bg-[#1c0f09]">
      <div className="flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        <div className="flex shrink-0">{primaryTrackItems}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {duplicateTrackItems}
        </div>
      </div>
    </div>
  );
}
