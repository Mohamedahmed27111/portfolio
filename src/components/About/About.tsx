"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper/SectionWrapper";
import styles from "./About.module.scss";

const highlights = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    label: "Education",
    value: "BSc Computer Science",
    sub: "Grade: Very Good",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
    label: "Experience",
    value: "1+ Year",
    sub: "Front-End Development",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    label: "Focus",
    value: "Front-End",
    sub: "React · Vue · Next.js",
  },
];

const skills = [
  "React.js", "Next.js", "Vue.js", "Nuxt.js",
  "TypeScript", "Tailwind CSS", "SCSS", "Framer Motion",
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

export default function About() {
  return (
    <SectionWrapper id="about">
      <motion.p className={styles.label} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        Get To Know
      </motion.p>
      <motion.h2 className={styles.heading} {...fadeUp(0.1)}>
        About Me
      </motion.h2>

      <div className={styles.layout}>
        {/* ── Left: bio + skills + CTA ── */}
        <motion.div className={styles.left} {...fadeUp(0.15)}>
          <h3 className={styles.intro}>
            Front-End Developer based in{" "}
            <span className="gradient-text">Cairo, Egypt</span>
          </h3>

          <p className={styles.bio}>
            Front-End Developer with a solid foundation in modern web development and a strong focus on
            building responsive, user-friendly interfaces. Recently earned a{" "}
            <strong>BSc in Computer Science</strong> (Grade: Very Good). Skilled in{" "}
            <strong>React.js</strong> with additional experience in <strong>Vue.js</strong> and{" "}
            <strong>Nuxt.js</strong>. Completed a technical internship and developed multiple front-end
            applications as part of learning and academic practice. Eager to contribute to dynamic
            front-end teams and grow through practical experience.
          </p>

          <div className={styles.skillsRow}>
            {skills.map((s) => (
              <span key={s} className={styles.skill}>{s}</span>
            ))}
          </div>

          <a href="#contact" className={styles.talkBtn} data-cursor-hover>
            Let&apos;s Talk
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>

        {/* ── Right: highlight cards ── */}
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              className={`${styles.highlight} glass`}
              {...fadeUp(0.2 + i * 0.1)}
            >
              <div className={styles.hlIcon}>{h.icon}</div>
              <div className={styles.hlText}>
                <p className={styles.hlLabel}>{h.label}</p>
                <p className={styles.hlValue}>{h.value}</p>
                <p className={styles.hlSub}>{h.sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
