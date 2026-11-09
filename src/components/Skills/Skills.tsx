"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper/SectionWrapper";
import styles from "./Skills.module.scss";

const icon = (children: React.ReactNode) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {children}
  </svg>
);

const skillCategories = [
  {
    title: "Frontend",
    icon: icon(
      <>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </>
    ),
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "SCSS", "Responsive Design"],
  },
  {
    title: "Backend",
    icon: icon(
      <>
        <rect x="2" y="3" width="20" height="8" rx="2" />
        <rect x="2" y="13" width="20" height="8" rx="2" />
        <path d="M6 7h.01M6 17h.01" />
      </>
    ),
    skills: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "RESTful API Design",
      "JWT Authentication",
      "Payment Gateway Integration",
      "Database Schema Design",
      "Server-Side Rendering",
    ],
  },
  {
    title: "CS Fundamentals",
    icon: icon(<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />),
    skills: ["OOP", "Data Structures", "Algorithms"],
  },
  {
    title: "Tools & Workflow",
    icon: icon(
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    ),
    skills: ["Git", "GitHub", "Vercel", "CI/CD", "Postman", "VS Code", "Agile/Scrum"],
  },
  {
    title: "Additional",
    icon: icon(<path d="M12 5v14M5 12h14" />),
    skills: ["Python", "Jest (Testing)"],
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <motion.p
        className={styles.label}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        What I Use
      </motion.p>
      <motion.h2
        className={styles.heading}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        Technical Skills
      </motion.h2>

      <motion.div
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {skillCategories.map((category) => (
          <motion.div key={category.title} className={`${styles.category} glass`} variants={item}>
            <div className={styles.categoryIcon}>{category.icon}</div>
            <h3 className={styles.categoryTitle}>{category.title}</h3>
            <div className={styles.badges}>
              {category.skills.map((skill) => (
                <motion.span
                  key={skill}
                  className={styles.badge}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  data-cursor-hover
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
