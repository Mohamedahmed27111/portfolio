import styles from "./About.module.scss";

const facts = [
  { term: "Based in", detail: "El Nozha, Cairo, Egypt" },
  { term: "Now", detail: "Software Engineer at CEPAC, since Nov 2025" },
  { term: "Degree", detail: "BSc Computer Science, Future Academy (2021–2025), Very Good" },
  { term: "Languages", detail: "Arabic (native), English (professional working proficiency)" },
  { term: "Background", detail: "Transportation-engineering software and computer vision" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 className="h2" data-reveal="head">About</h2>
          <div className={styles.text}>
            <p data-reveal="up">
              I&apos;m a full-stack engineer who ships production web applications with React, Next.js,
              Node.js, Express, and PostgreSQL.
            </p>
            <p data-reveal="up" style={{ "--i": 1 } as React.CSSProperties}>
              I design RESTful APIs, build JWT authentication, and turn designs into responsive
              interfaces. My team works in Agile sprints, so I&apos;m used to planning, stand-ups, and code
              review.
            </p>
            <p data-reveal="up" style={{ "--i": 2 } as React.CSSProperties}>
              Before moving into full-stack work I labeled LiDAR data for autonomous-systems projects and
              led a team of six on a computer vision graduation project. That is why I care about
              accuracy, and about testing what I build.
            </p>
          </div>
        </div>

        <dl className={styles.facts}>
          {facts.map((f, i) => (
            <div key={f.term} className={styles.row} data-reveal="up" style={{ "--i": i } as React.CSSProperties}>
              <dt>{f.term}</dt>
              <dd>{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
