import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./Projects.module.scss";

interface Project {
  title: string;
  stack: string;
  points: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  links: { label: string; href: string }[];
  codeUrl?: string;
}

const COMMUTER_CODE_URL = ""; // TODO: add the Commuter repository URL.
const MOVIEMAZE_CODE_URL = "https://github.com/Mohamedahmed27111/Movie-Maze";
const MERCEDES_CODE_URL = "https://github.com/Mohamedahmed27111/Mercedes-AMG";

const featured: Project = {
  title: "Commuter",
  stack: "Next.js, TypeScript, Express.js, PostgreSQL. Built at CEPAC",
  points: [
    "Passenger, driver, and admin portals backed by a REST API of 40+ endpoints covering booking, fare calculation, ratings, and notifications.",
    "Online payment gateway with server-side payment verification, plus a wallet that supports combined wallet-and-card payments.",
    "Trip cancellation with refund and penalty rules, and a driver onboarding flow with document upload and verification.",
  ],
  image: "/projects/commuter.png",
  imageAlt: "Commuter ride-booking platform interface for passengers, drivers, and administrators",
  imageWidth: 1264,
  imageHeight: 529,
  links: [{ label: "Visit commuter.site", href: "https://commuter.site/" }],
  codeUrl: COMMUTER_CODE_URL,
};

const others: Project[] = [
  {
    title: "Arabic License Plate Recognition",
    stack: "Python (FastAPI), YOLOv9, OpenCV, PaddleOCR, EasyOCR, React, Firebase. Graduation project, grade A+",
    points: [
      "Led a team of 6. YOLOv9 finds the plate, then PaddleOCR and EasyOCR read several OpenCV-enhanced copies of it and the most frequent reading wins. It reached 96% accuracy on 500+ test images.",
      "Two React web apps, for parking and for compound gates, work with a FastAPI back end and Firebase.",
    ],
    image: "/projects/license-plate.png",
    imageAlt: "Arabic license plate recognition project interface and results",
    imageWidth: 1264,
    imageHeight: 529,
    links: [{ label: "View on GitHub", href: "https://github.com/Mohamedahmed27111/Graduation-Project" }],
  },
  {
    title: "MovieMaze",
    stack: "React, TMDb API",
    points: [
      "Movie search app with debounced search (300 ms) to cut API calls, genre filtering, and a responsive layout.",
    ],
    image: "/projects/moviemaze.png",
    imageAlt: "MovieMaze movie discovery and search interface",
    imageWidth: 1264,
    imageHeight: 495,
    links: [{ label: "Live demo", href: "https://movie-maze-delta.vercel.app/" }],
    codeUrl: MOVIEMAZE_CODE_URL,
  },
  {
    title: "Mercedes-AMG F1 landing page",
    stack: "React, SCSS (BEM)",
    points: [
      "Single-page landing site with a modular SCSS architecture following BEM, CSS animations, and responsive breakpoints.",
    ],
    image: "/projects/mercedes-amg.png",
    imageAlt: "Mercedes-AMG Formula 1 landing page",
    imageWidth: 1264,
    imageHeight: 529,
    links: [{ label: "Live demo", href: "https://mercedes-amg-seven.vercel.app/" }],
    codeUrl: MERCEDES_CODE_URL,
  },
];

function hasPublicImage(src: string) {
  return existsSync(join(process.cwd(), "public", src.slice(1)));
}

function ProjectImage({ project, featured = false }: { project: Project; featured?: boolean }) {
  const imageExists = hasPublicImage(project.image);

  return (
    <div className={`${styles.imageFrame} ${featured ? styles.featuredImage : styles.cardImage}`}>
      {imageExists ? (
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          sizes={featured ? "(max-width: 860px) 100vw, 55vw" : "(max-width: 960px) 100vw, 33vw"}
          className={styles.projectImage}
        />
      ) : (
        <div className={styles.imagePlaceholder} aria-hidden="true">
          <span className={styles.placeholderPlate}>MA</span>
          <span className={styles.placeholderCaption}>Project screenshot coming soon</span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2 className="h2" data-reveal="head">Projects</h2>

        <article className={styles.sign} data-reveal="pop">
          <div className={styles.signInner}>
            <div className={styles.signHead}>
              <h3 className={`display ${styles.signTitle}`}>{featured.title}</h3>
              <p className={styles.signStack}>{featured.stack}</p>
            </div>
            <div className={styles.featuredContent}>
              <ul className={styles.signPoints}>
                {featured.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ProjectImage project={featured} featured />
              <div className={styles.projectLinks}>
                {featured.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={styles.signLink}>
                    {link.label}
                  </a>
                ))}
                {featured.codeUrl && (
                  <a href={featured.codeUrl} target="_blank" rel="noopener noreferrer" className={styles.signLink}>
                    Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>

        <div className={styles.grid}>
          {others.map((project, i) => (
            <article key={project.title} className={styles.card} data-reveal="up" style={{ "--i": i } as CSSProperties}>
              <ProjectImage project={project} />
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardStack}>{project.stack}</p>
              <ul className={styles.cardPoints}>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className={styles.projectLinks}>
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="ulink">
                    {link.label}
                  </a>
                ))}
                {project.codeUrl && (
                  <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="ulink">
                    Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
