"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper/SectionWrapper";
import styles from "./Projects.module.scss";

interface Project {
  title: string;
  description: string;
  tech: string[];
  live?: string;
  github?: string;
}

const completedProjects: Project[] = [
  {
    title: "Mercedes-AMG F1 Fan Website",
    description:
      "A fan-built website dedicated to the Mercedes-AMG Petronas F1 Team. Features team info, driver profiles, and race highlights with dynamic content and smooth animations.",
    tech: ["React.js", "SCSS", "Framer Motion"],
    live: "https://mercedes-amg-seven.vercel.app/",
  },
  {
    title: "MovieMaze",
    description:
      "A movie discovery platform powered by the TMDb API. Browse trending, top-rated, and upcoming movies with detailed info, trailers, and a sleek search experience.",
    tech: ["React.js", "TMDb API", "Tailwind CSS"],
    live: "https://movie-maze-delta.vercel.app/",
  },
  {
    title: "SerenadeSphere",
    description:
      "A music exploration app using the Last.fm API. Discover top artists, albums, and tracks with an immersive UI designed for music lovers.",
    tech: ["React.js", "Last.fm API", "SCSS"],
    live: "https://serenade-sphere.vercel.app/",
  },
  {
    title: "Vibely",
    description:
      "A personalized music discovery web app delivering tailored recommendations based on user preferences. Integrates Deezer, Last.fm, and Genius APIs for music data, smart lyrics (Arabic + global), and real-time search in a modern dark UI.",
    tech: ["Nuxt 3", "Tailwind CSS", "Deezer API", "Last.fm API", "Genius API"],
    live: "https://vibely-five.vercel.app/",
  },
  {
    title: "CRUD Item Manager",
    description:
      "Built with Next.js 16, React 19, and Tailwind CSS, featuring item and category management with a clean, component-based architecture. Includes custom hooks, local storage handling, and modern UI elements to demonstrate scalable CRUD operations.",
    tech: ["Next.js 16", "React 19", "Tailwind CSS", "Custom Hooks", "Local Storage"],
    live: "https://crud-omega-nine-60.vercel.app/",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
    if (active) document.addEventListener("keydown", onKey);
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <SectionWrapper id="projects">
      <motion.p
        className={styles.label}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        My Work
      </motion.p>
      <motion.h2
        className={styles.heading}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        Projects
      </motion.h2>

      <motion.div
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {completedProjects.map((project, idx) => (
          <motion.div
            key={project.title}
            className={`${styles.card} glass`}
            variants={item}
            onClick={() => setActive(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setActive(project)}
            aria-label={`Open ${project.title} details`}
          >
            <div className={styles.accentBar} />
            <div className={styles.cardInner}>
              <div className={styles.cardTop}>
                <div className={styles.expandHint}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                </div>
              </div>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDesc}>{project.description}</p>
              <div className={styles.techStack}>
                {project.tech.slice(0, 3).map((t) => (
                  <span key={t} className={styles.techBadge}>{t}</span>
                ))}
                {project.tech.length > 3 && (
                  <span className={styles.techMore}>+{project.tech.length - 3}</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, scale: 0.93, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 24 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                className={styles.closeBtn}
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              {/* Title */}
              <h3 className={styles.modalTitle}>{active.title}</h3>

              {/* Description */}
              <p className={styles.modalDesc}>{active.description}</p>

              {/* All tech badges */}
              <div className={styles.modalTech}>
                {active.tech.map((t) => (
                  <span key={t} className={styles.techBadge}>{t}</span>
                ))}
              </div>

              {/* Actions */}
              <div className={styles.modalActions}>
                {active.live && (
                  <a
                    href={active.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.visitBtn}
                    data-cursor-hover
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                    </svg>
                    Visit Project
                  </a>
                )}
                {active.github && (
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.githubBtn}
                    data-cursor-hover
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
