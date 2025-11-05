// Compétences avec niveaux (à ajuster si tu veux)
const SKILLS = [
  {
    group: "Front-End",
    items: [
      { name: "React / Vite", level: 88 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Framer Motion", level: 70 },
      { name: "Bootstrap", level: 80 },
    ],
    tags: ["SPA", "Perf", "A11y"],
  },
  {
    group: "Back-End",
    items: [
      { name: "Node / Express", level: 82 },
      { name: "Django", level: 75 },
      { name: "Laravel", level: 60 },
      { name: "Spring Boot", level: 88 },

    ],
    tags: ["Security", "Testing"],
  },
  {
    group: "Data et Data Visualization",
    items: [
      { name: "Pandas", level: 85 },
      { name: "Numpy", level: 85 },
      { name: "Power Bi", level: 90 },
      { name: "Tableau", level: 85 },
      { name: "Seaborn", level: 85 },

      
    ],
    tags: ["Data", "Viz"],
  },
  {
    group: "DevOps & Outillage",
    items: [
      { name: "Docker", level: 68 },
      { name: "CI/CD (Vercel/Render)", level: 74 },
      { name: "Git / GitHub Actions", level: 78 },
    ],
    tags: ["Deploy", "Monitoring"],
  },
  {
    group: "Base de Données",
    items: [
      { name: "PostgreSql", level: 85 },
      { name: "MySql", level: 80 },
      { name: "Oracle", level: 70 },
    ],
    tags: ["SQL", "NoSQL"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="tw-mx-auto tw-max-w-6xl tw-px-4 tw-pb-20">
      <h2 className="tw-text-2xl md:tw-text-3xl tw-font-bold tw-mb-6">Compétences</h2>

      <div className="tw-grid tw-gap-6 sm:tw-grid-cols-2 lg:tw-grid-cols-3">

        {SKILLS.map((s) => (
          <div
            key={s.group}
            className="tw-rounded-2xl tw-border tw-border-white/10 tw-bg-white/5 tw-p-5 tw-shadow-xl tw-backdrop-blur"
          >
            <div className="tw-flex tw-items-center tw-justify-between">
              <h3 className="tw-text-lg tw-font-semibold">{s.group}</h3>
              <div className="tw-flex tw-gap-2">
                {s.tags?.map((t) => (
                  <span
                    key={t}
                    className="tw-rounded-lg tw-border tw-border-white/10 tw-bg-white/10 tw-px-2 tw-py-0.5 tw-text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <ul className="tw-mt-4 tw-space-y-3">
              {s.items.map((it) => (
                <li key={it.name}>
                  <div className="tw-mb-1 tw-flex tw-items-center tw-justify-between tw-text-sm">
                    <span className="tw-text-white/90">{it.name}</span>
                    <span className="tw-text-white/60">{it.level}%</span>
                  </div>
                  <div className="tw-h-2.5 tw-w-full tw-rounded-full tw-bg-white/10 tw-overflow-hidden">
                    <div
                      className="tw-h-full tw-rounded-full tw-bg-gradient-to-r tw-from-cyan-400 tw-to-blue-500 tw-transition-[width] tw-duration-700"
                      style={{ width: `${it.level}%` }}
                      aria-hidden
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
