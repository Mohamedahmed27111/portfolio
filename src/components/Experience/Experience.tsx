import styles from "./Experience.module.scss";

const experiences = [
  {
    role: "Software Engineer",
    org: "CEPAC, transportation engineering firm",
    place: "Cairo, Egypt",
    period: "Nov 2025 – present",
    current: true,
    bullets: [
      "Build Commuter, a full-stack ride-booking platform, using Next.js server-side rendering for SEO-critical pages, an Express.js REST API, and a PostgreSQL database with an indexed schema for efficient queries.",
      "Build a responsive UI with TypeScript and Tailwind CSS, implementing JWT authentication, form validation with error handling, and dynamic routing for user workflows.",
      "Collaborate in an Agile team (sprint planning, daily standups, code reviews) and conduct competitive analysis to turn market insights into prioritized feature requirements.",
    ],
  },
  {
    role: "Data Labeling Annotator",
    org: "MICRO Engineering",
    place: "Cairo, Egypt",
    period: "Oct 2024 – Apr 2025",
    current: false,
    bullets: [
      "Annotated LiDAR sensor data and images for machine learning datasets, ensuring quality standards for autonomous systems projects.",
      "Processed and labeled data according to project specifications as part of computer vision workflows.",
    ],
  },
  {
    role: "Front-End Development Intern",
    org: "WebStdy",
    place: "Cairo, Egypt",
    period: "May 2024 – Aug 2024",
    current: false,
    bullets: [
      "Completed an intensive 400-hour front-end bootcamp, building hands-on projects with modern frameworks and Tailwind CSS component architecture.",
      "Integrated RESTful APIs using asynchronous data fetching and error handling patterns within a component-based architecture.",
    ],
  },
];

const certifications = [
  {
    name: "Google Developer Student Clubs (GDSC) core team member",
    href: "https://drive.google.com/file/d/1TE3m3Mob_HIuYSoeF2AiuLVsbj-MCUbN/view",
  },
  {
    name: "Full Stack Web Development certificate",
    href: "https://drive.google.com/file/d/1vyd7hdtVWnaLf5Uxf3uhtTYEpo_jGRLQ/view",
  },
  {
    name: "Front-End Development training certificate",
    href: "https://drive.google.com/file/d/1Df3btKVQQyieBk9Dp3U1LCDrG5tj3kQ-/view",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <h2 className="h2" data-reveal="head">Experience</h2>

        {/* A route, newest stop first */}
        <ol className={styles.route} data-progress="fill">
          {experiences.map((e) => (
            <li key={e.role + e.org} className={`${styles.stop} ${e.current ? styles.current : ""}`} data-reveal="up">
              <span className={styles.station} aria-hidden="true" />
              <p className={styles.period}>{e.period}</p>
              <div className={styles.body}>
                <h3 className={styles.role}>{e.role}</h3>
                <p className={styles.org}>
                  {e.org}, {e.place}
                </p>
                <ul className={styles.bullets}>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.extras} data-reveal="up">
          <div>
            <h3 className={styles.extraTitle}>Education</h3>
            <p className={styles.eduName}>Bachelor of Science in Computer Science</p>
            <p className={styles.muted}>Future Academy, Egypt</p>
            <p className={styles.muted}>2021 – 2025 · Graduated June 2025 · Overall grade: Very Good</p>
          </div>
          <div>
            <h3 className={styles.extraTitle}>Certifications</h3>
            <ul className={styles.certs}>
              {certifications.map((c) => (
                <li key={c.name}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="ulink">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
