import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ia from "../Images/machinelearning1.webp";
import bi from "../Images/Technology.MachineLearning.AI__5_0.jpg.webp";
import auto from "../Images/App Ia.webp";
import web from "../Images/develeoppementweb.jpg";
/** Exemple de data */
const PROJECTS = [
  { id: "ml",   title: "Machine Learning",   subtitle: "Computer Vision, NLP, MLOps", image: ia, tags: ["Python","FastAPI","Docker"], repo: "#", demo: "#" },
  { id: "bi",   title: "Power BI Dashboard", subtitle: "DAX, Modélisation, UX",        image: bi, tags: ["Power BI","DAX"], demo: "#" },
  { id: "api",  title: "API Matching Talents", subtitle: "Node/Express, PostgreSQL, scoring", image: "/images/p3.jpg", tags: ["Node","PostgreSQL","JWT"], repo: "#" },
  { id: "auto", title: "Automation App",     subtitle: "Bots, APIs, Schedulers",       image: auto, tags: ["CRON","Webhook","Slack"], repo: "#", demo: "#" },
  { id: "web",  title: "Développement Web",  subtitle: "vitrine, e-commerce, APIs, voyage", image: web, tags: ["React","API","Stripe"], repo: "#", demo: "#" },
];

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="tw-mx-auto tw-max-w-6xl tw-px-4 tw-pb-20">
      <h2 className="tw-text-2xl md:tw-text-3xl tw-font-bold tw-mb-6">Projets</h2>

      <div className="tw-grid tw-gap-6 sm:tw-grid-cols-2 lg:tw-grid-cols-3">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} data={p} onOpen={() => setActive(p)} index={i} />
        ))}
      </div>

      {/* Overlay plein écran au clic */}
      <AnimatePresence>
        {active && <ProjectOverlay project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

/* ---------------------- Card ---------------------- */
function ProjectCard({ data, onOpen, index }) {
  const onKey = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: 0.04 * index }}
      className="tw-group tw-relative tw-overflow-hidden tw-rounded-2xl tw-border tw-border-white/10 tw-bg-white/5 tw-shadow-xl tw-backdrop-blur"
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={onKey}
      aria-label={`Ouvrir ${data.title}`}
    >
      <div className="tw-relative tw-h-44 tw-w-full tw-overflow-hidden">
        <img
          src={data.image}
          alt={data.title}
          className="tw-h-full tw-w-full tw-object-cover tw-transform tw-transition tw-duration-500 tw-ease-out group-hover:tw-scale-105"
          loading="lazy"
          decoding="async"
          onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop"; }}
        />
        <div className="tw-absolute tw-inset-x-0 tw-bottom-0 tw-bg-gradient-to-t tw-from-black/60 tw-to-transparent tw-p-3">
          <h3 className="tw-text-lg tw-font-semibold">{data.title}</h3>
          <p className="tw-text-white/70 tw-text-sm">{data.subtitle}</p>
        </div>
      </div>

      {data.tags?.length ? (
        <div className="tw-flex tw-flex-wrap tw-gap-2 tw-p-4">
          {data.tags.map((t) => (
            <span key={t} className="tw-rounded-lg tw-border tw-border-white/10 tw-bg-white/10 tw-px-2.5 tw-py-1 tw-text-xs">
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </motion.article>
  );
}

/* ---------------------- Overlay (RENOMMÉ) ---------------------- */
function ProjectOverlay({ project, onClose }) {
  return (
    <motion.div
      className="tw-fixed tw-inset-0 tw-z-50 tw-flex tw-items-end md:tw-items-center tw-justify-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      aria-modal="true" role="dialog"
    >
      <div className="tw-absolute tw-inset-0 tw-bg-black/50" onClick={onClose} aria-hidden />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="tw-relative tw-z-10 tw-w-full md:tw-w-[720px] tw-max-w-[95vw] tw-rounded-2xl tw-border tw-border-white/10 tw-bg-[#0b1620] tw-shadow-2xl tw-overflow-hidden"
      >
        <div className="tw-relative tw-aspect-[16/9] tw-w-full tw-overflow-hidden">
          <img src={project.image} alt={project.title} className="tw-h-full tw-w-full tw-object-cover" />
          <button
            onClick={onClose}
            className="tw-absolute tw-right-3 tw-top-3 tw-rounded-xl tw-bg-black/40 tw-backdrop-blur tw-p-2 tw-text-white hover:tw-bg-black/60"
            aria-label="Fermer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="tw-p-5">
          <h3 className="tw-text-xl tw-font-bold">{project.title}</h3>
          <p className="tw-text-white/70 tw-mt-1">{project.subtitle}</p>

          {project.tags?.length ? (
            <div className="tw-mt-3 tw-flex tw-flex-wrap tw-gap-2">
              {project.tags.map((t) => (
                <span key={t} className="tw-rounded-lg tw-border tw-border-white/10 tw-bg-white/10 tw-px-2.5 tw-py-1 tw-text-xs">
                  {t}
                </span>
              ))}
            </div>
          ) : null}

          <div className="tw-mt-5 tw-flex tw-flex-wrap tw-gap-3">
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer"
                 className="tw-inline-flex tw-items-center tw-justify-center tw-rounded-2xl tw-px-4 tw-py-2 tw-font-semibold tw-bg-[#1f4a6b] hover:tw-bg-[#255780] tw-border tw-border-white/10">
                Repo
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer"
                 className="tw-inline-flex tw-items-center tw-justify-center tw-rounded-2xl tw-px-4 tw-py-2 tw-font-semibold tw-border tw-border-white/20 hover:tw-border-white/40">
                Demo
              </a>
            )}
            <button onClick={onClose}
              className="tw-ml-auto tw-inline-flex tw-items-center tw-justify-center tw-rounded-2xl tw-px-4 tw-py-2 tw-font-semibold tw-border tw-border-white/20 hover:tw-border-white/40">
              Fermer
            </button>
          </div>

          <div className="tw-mt-6 tw-grid tw-gap-3 sm:tw-grid-cols-2">
            <div className="tw-rounded-xl tw-border tw-border-white/10 tw-bg-white/5 tw-p-4">
              <p className="tw-text-sm tw-text-white/80">
                <span className="tw-font-semibold">Objectif :</span> expliquer brièvement la problématique et la solution.
              </p>
            </div>
            <div className="tw-rounded-xl tw-border tw-border-white/10 tw-bg-white/5 tw-p-4">
              <p className="tw-text-sm tw-text-white/80">
                <span className="tw-font-semibold">Impact :</span> KPI mesurable (ex. −35% temps d’analyse).
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
