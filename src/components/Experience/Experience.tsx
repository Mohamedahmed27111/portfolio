"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper/SectionWrapper";
import styles from "./Experience.module.scss";

const experiences = [
  {
    role: "Software Engineer & Business Analyst",
    company: "CEPAC",
    period: "November 2025 – Present",
    isCurrent: true,
    certificate: null,
    description:
      "Analyzed transportation and traffic engineering workflows in collaboration with engineers. Developed internal software tools using Python and front-end technologies to support analysis the workflow and optimize it.",
    tech: ["Python", "React.js", "Tailwind CSS", "Next.js"],
  },
  {
    role: "Front-End Developer Intern",
    company: "WebStdy",
    period: "May 2024 – Aug 2024",
    isCurrent: false,
    certificate: "https://drive.google.com/file/d/1Df3btKVQQyieBk9Dp3U1LCDrG5tj3kQ-/view",
    description:
      "Worked with Vue.js, Nuxt.js, and Tailwind CSS to develop interactive, responsive UIs. Handled API integration, routing, and optimized components for performance.",
    tech: ["Vue.js", "Nuxt.js", "Tailwind CSS"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <motion.p
        className={styles.label}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        My Journey
      </motion.p>
      <motion.h2
        className={styles.heading}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        Experience
      </motion.h2>

      <motion.div
        className={styles.timeline}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <div className={styles.line} />
        {experiences.map((exp) => (
          <motion.div key={exp.company} className={`${styles.timelineItem} glass`} variants={item}>
            <div className={styles.dot}>
              {exp.isCurrent && <span className={styles.pulse} />}
            </div>
            <div className={styles.content}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <p className={styles.company}>{exp.company}</p>
                </div>
                <div className={styles.periodWrapper}>
                  <span className={`${styles.period} ${exp.isCurrent ? styles.current : ""}`}>
                    {exp.period}
                  </span>
                  {exp.certificate && (
                    <a href={exp.certificate} target="_blank" rel="noopener noreferrer" className={styles.certLink} data-cursor-hover>
                      View Certificate
                    </a>
                  )}
                </div>
              </div>
              <p className={styles.description}>{exp.description}</p>
              <div className={styles.techStack}>
                {exp.tech.map((t) => (
                  <span key={t} className={styles.techBadge}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
