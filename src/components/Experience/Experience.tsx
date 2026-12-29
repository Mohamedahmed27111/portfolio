import styles from "./Experience.module.scss";

const experiences = [
  {
    role: "Software Engineer",
    org: "CEPAC",
    place: "Cairo, Egypt",
    period: "Nov 2025 – present",
    current: true,
    bullets: [
      "Built the passenger, driver and admin portals of a ride-booking platform. The REST API behind them has 40+ endpoints for booking, fare calculation, ratings and notifications.",
      "Connected an online payment gateway with server-side verification, and added a wallet that can be used together with a card.",
      "Wrote the trip cancellation rules for refunds and penalties, and the driver sign-up flow with document upload and verification.",
      "Build features with Next.js, TypeScript, Tailwind CSS, Express and PostgreSQL, including JWT login, form validation and server-side rendering for search engine optimization (SEO).",
      "Compared competing products to help decide which features to build first.",
    ],
  },
  {
    role: "Data Labeling Annotator",
    org: "MICRO Engineering",
    place: "Cairo, Egypt",
    period: "Oct 2024 – Apr 2025",
    current: false,
    bullets: [
      "Labeled LiDAR data and images for machine learning datasets used in autonomous systems, following the guidelines and quality checks of each project.",
    ],
  },
  {
    role: "Front-End Development Intern",
    org: "WebStdy",
    place: "Cairo, Egypt",
    period: "May 2024 – Aug 2024",
    current: false,
    bullets: [
      "Completed 400 hours of front-end training and built practice projects with Tailwind CSS components.",
      "Connected pages to REST APIs with async requests and error handling.",
      "Worked in an Agile team with sprint planning, daily standups and code reviews.",
    ],
  },
];

const certifications = [
  {
    name: "Google Developer Student Clubs core team member, Future Academy, 2023–2024",
    href: "https://drive.google.com/file/d/1TE3m3Mob_HIuYSoeF2AiuLVsbj-MCUbN/view",
  },
  {
    name: "Full Stack Diploma (180 hours), Instant Software Solutions, Dec 2023",
    href: "https://drive.google.com/file/d/1vyd7hdtVWnaLf5Uxf3uhtTYEpo_jGRLQ/view",
  },
  {
    name: "Front-End Development training, WebStdy, Aug 2024",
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
