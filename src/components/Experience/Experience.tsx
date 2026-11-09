"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper/SectionWrapper";
import styles from "./Experience.module.scss";

const experiences = [
  {
    role: "Software Engineer",
    company: "CEPAC · Transportation Engineering Firm",
    location: "Cairo, Egypt",
    period: "Nov 2025 – Present",
    isCurrent: true,
    certificate: null as string | null,
    bullets: [
      "Build Commuter, a full-stack ride-booking platform, using Next.js server-side rendering for SEO-critical pages, an Express.js REST API, and a PostgreSQL database with an indexed schema for efficient queries.",
      "Build a responsive UI with TypeScript and Tailwind CSS, implementing JWT authentication, form validation with error handling, and dynamic routing for user workflows.",
      "Collaborate in an Agile team (sprint planning, daily standups, code reviews) and conduct competitive analysis to turn market insights into prioritized feature requirements.",
    ],
    tech: ["Next.js", "TypeScript", "Express.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    role: "Data Labeling Annotator",
    company: "MICRO Engineering",
    location: "Cairo, Egypt",
    period: "Oct 2024 – Apr 2025",
    isCurrent: false,
    certificate: null as string | null,
    bullets: [
      "Annotated LiDAR sensor data and images for machine learning datasets, ensuring quality standards for autonomous systems projects.",
      "Processed and labeled data according to project specifications as part of computer vision workflows.",
    ],
    tech: ["LiDAR", "Computer Vision", "Data Annotation"],
  },
  {
    role: "Front-End Development Intern",
    company: "WebStdy",
    location: "Cairo, Egypt",
    period: "May 2024 – Aug 2024",
    isCurrent: false,
    certificate: "https://drive.google.com/file/d/1Df3btKVQQyieBk9Dp3U1LCDrG5tj3kQ-/view" as string | null,
    bullets: [
      "Completed an intensive 400-hour front-end bootcamp, building hands-on projects with modern frameworks and Tailwind CSS component architecture.",
      "Integrated RESTful APIs using asynchronous data fetching and error handling patterns within a component-based architecture.",
    ],
    tech: ["React.js", "Tailwind CSS", "REST APIs"],
  },
];

const certifications = [
  {
    name: "Google Developer Student Clubs (GDSC) Core Team Member",
    href: "https://drive.google.com/file/d/1TE3m3Mob_HIuYSoeF2AiuLVsbj-MCUbN/view",
  },
  {
    name: "Full Stack Web Development Certificate",
    href: "https://drive.google.com/file/d/1vyd7hdtVWnaLf5Uxf3uhtTYEpo_jGRLQ/view",
  },
  {
    name: "Front-End Development Training Certificate",
    href: "https://drive.google.com/file/d/1Df3btKVQQyieBk9Dp3U1LCDrG5tj3kQ-/view",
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
        Experience &amp; Education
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
          <motion.div key={exp.role + exp.company} className={`${styles.timelineItem} glass`} variants={item}>
            <div className={styles.dot}>
              {exp.isCurrent && <span className={styles.pulse} />}
            </div>
            <div className={styles.content}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <p className={styles.company}>
                    {exp.company} <span className={styles.location}>· {exp.location}</span>
                  </p>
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
              <ul className={styles.bullets}>
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className={styles.techStack}>
                {exp.tech.map((t) => (
                  <span key={t} className={styles.techBadge}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className={styles.extras}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className={`${styles.extraCard} glass`}>
          <h3 className={styles.extraTitle}>Education</h3>
          <p className={styles.role}>Bachelor of Science in Computer Science</p>
          <p className={styles.company}>Future Academy, Egypt</p>
          <p className={styles.extraMeta}>2021 – 2025 · Graduated June 2025 · Overall grade: Very Good</p>
        </div>
        <div className={`${styles.extraCard} glass`}>
          <h3 className={styles.extraTitle}>Certifications</h3>
          <ul className={styles.certList}>
            {certifications.map((c) => (
              <li key={c.name}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={styles.certLink} data-cursor-hover>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
