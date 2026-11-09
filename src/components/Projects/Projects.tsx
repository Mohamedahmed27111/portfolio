import styles from "./Projects.module.scss";

interface Project {
  title: string;
  stack: string;
  points: string[];
  links: { label: string; href: string }[];
}

const featured: Project = {
  title: "Commuter",
  stack: "Next.js, TypeScript, Express.js, PostgreSQL",
  points: [
    "Passenger, driver, and admin portals backed by a REST API of 40+ endpoints covering booking, fare calculation, ratings, and notifications.",
    "Online payment gateway with server-side payment verification, plus a wallet that supports combined wallet-and-card payments.",
    "Trip cancellation with refund and penalty rules, and a driver onboarding flow with document upload and verification.",
  ],
  links: [{ label: "Visit commuter.site", href: "https://commuter.site/" }],
};

const others: Project[] = [
  {
    title: "Arabic License Plate Recognition",
    stack: "Python, React, REST API. Graduation project, grade A+",
    points: [
      "Led a team of 6 students to build a computer vision system for Arabic license plates: 96% recognition accuracy across 500+ test images.",
      "Designed a React frontend that talks to the Python backend over a REST API, and presented live technical demos.",
    ],
    links: [{ label: "View on GitHub", href: "https://github.com/Mohamedahmed27111/Graduation-Project" }],
  },
  {
    title: "MovieMaze",
    stack: "React, TMDb API",
    points: [
      "Movie search app with debounced search (300 ms) to cut API calls, genre filtering, and a responsive layout.",
    ],
    links: [{ label: "Live demo", href: "https://movie-maze-delta.vercel.app/" }],
  },
  {
    title: "Mercedes-AMG F1 landing page",
    stack: "React, SCSS (BEM)",
    points: [
      "Single-page landing site with a modular SCSS architecture following BEM, CSS animations, and responsive breakpoints.",
    ],
    links: [{ label: "Live demo", href: "https://mercedes-amg-seven.vercel.app/" }],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2 className="h2" data-reveal="head">Projects</h2>

        {/* Featured project, styled like a highway sign */}
        <article className={styles.sign} data-reveal="pop">
          <div className={styles.signInner}>
            <div className={styles.signHead}>
              <h3 className={`display ${styles.signTitle}`}>{featured.title}</h3>
              <p className={styles.signStack}>{featured.stack}</p>
            </div>
            <ul className={styles.signPoints}>
              {featured.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a href={featured.links[0].href} target="_blank" rel="noopener noreferrer" className={styles.signLink}>
              {featured.links[0].label}
            </a>
          </div>
        </article>

        <div className={styles.grid}>
          {others.map((p, i) => (
            <article key={p.title} className={styles.card} data-reveal="up" style={{ "--i": i } as React.CSSProperties}>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardStack}>{p.stack}</p>
              <ul className={styles.cardPoints}>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="ulink">
                  {l.label}
                </a>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
