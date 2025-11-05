import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="tw-relative tw-overflow-hidden">
      {/* halo doux */}
      <div aria-hidden className="tw-pointer-events-none tw-absolute -tw-top-24 -tw-left-20 tw-h-[34rem] tw-w-[34rem] tw-rounded-full tw-bg-cyan-500/20 tw-blur-[120px]" />
      <div aria-hidden className="tw-pointer-events-none tw-absolute -tw-bottom-24 -tw-right-20 tw-h-[34rem] tw-w-[34rem] tw-rounded-full tw-bg-blue-600/20 tw-blur-[140px]" />

      <div className="tw-mx-auto tw-max-w-6xl tw-px-4 tw-pt-10 tw-pb-12 md:tw-pt-16 md:tw-pb-16">
        {/* petit badge au-dessus */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-white/10 tw-bg-white/10 tw-px-3 tw-py-1 tw-text-sm tw-text-white/80"
        >
          <span className="tw-h-2 tw-w-2 tw-rounded-full tw-bg-cyan-400" />
          Disponible pour alternance & missions
        </motion.div>

        {/* headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="tw-mt-4 tw-text-4xl sm:tw-text-5xl md:tw-text-6xl tw-font-extrabold tw-tracking-tight"
        >
          <span className="tw-bg-gradient-to-br tw-from-white tw-to-white/60 tw-bg-clip-text tw-text-transparent">
            Je conçois des apps & expériences data
          </span>
          <br />
          <span className="tw-bg-gradient-to-r tw-from-cyan-400 tw-to-blue-400 tw-bg-clip-text tw-text-transparent">
            qui créent de l’impact
          </span>
        </motion.h1>

        {/* sous-titre */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="tw-mt-4 tw-max-w-3xl tw-text-lg md:tw-text-xl tw-text-white/80"
        >
          Développeur full-stack & Data Analyst. React/Node, PostgreSQL, Python, Power BI.
          J’aligne technique, performance et UX pour livrer vite et bien.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="tw-mt-7 tw-flex tw-flex-wrap tw-gap-3"
        >
          <a
            href="/cv.pdf"
            className="tw-inline-flex tw-items-center tw-justify-center tw-rounded-2xl tw-px-5 tw-py-3 tw-font-semibold tw-bg-[#1f4a6b] hover:tw-bg-[#255780] tw-border tw-border-white/10 tw-shadow-lg tw-shadow-black/30"
          >
            Télécharger le CV
          </a>
          <a
            href="#projects"
            className="tw-inline-flex tw-items-center tw-justify-center tw-rounded-2xl tw-px-5 tw-py-3 tw-font-semibold tw-border tw-border-white/20 hover:tw-border-white/40"
          >
            Voir mes projets
          </a>
        </motion.div>
      </div>
    </section>
  );
}
