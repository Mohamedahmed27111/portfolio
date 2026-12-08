import type { CSSProperties } from "react";
import styles from "./Hero.module.scss";

const facts = [
  { value: "96%", count: 96, suffix: "%", text: "recognition accuracy on 500+ test images, Arabic license plate system" },
  { value: "40+", count: 40, suffix: "+", text: "REST endpoints behind Commuter's passenger, driver, and admin portals" },
  { value: "400h", count: 400, suffix: "h", text: "front-end bootcamp, followed by a full-stack role at CEPAC" },
];

export default function Hero() {
  return (
    <section id="home" className={styles.hero} data-progress="leave">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.where} data-reveal="up">Software engineer in Cairo, Egypt</p>
          <h1 className={`display ${styles.name}`}>
            <span className={styles.line} data-reveal="head" style={{ "--i": 1 } as CSSProperties}>
              Mohamed
            </span>
            <span className={styles.line} data-reveal="head" style={{ "--i": 2 } as CSSProperties}>
              Ahmed
            </span>
          </h1>
          <p className={styles.lead} data-reveal="up" style={{ "--i": 3 } as CSSProperties}>
            I build full-stack web apps with React, Next.js, Node.js, and PostgreSQL. Right now I&apos;m
            building Commuter, a ride-booking platform, at a transportation engineering firm.
          </p>
          <div className={styles.buttons} data-reveal="up" style={{ "--i": 4 } as CSSProperties}>
            <a href="#projects" className={styles.primary}>
              See my projects
            </a>
            <a href="#contact" className={styles.secondary}>
              Get in touch
            </a>
          </div>
        </div>

        <div className={styles.plateSlot} data-reveal="up">
          <div className={styles.float}>
          <div className={styles.plate} role="img" aria-label="A Cairo license plate with Mohamed Ahmed's initials and the year 2025">
            <span className={styles.bolt} style={{ left: 14 }} />
            <span className={styles.bolt} style={{ right: 14 }} />
            <div className={styles.plateTop}>
              <span>EGYPT</span>
              <span>CAIRO</span>
            </div>
            <div className={styles.plateMain}>
              <span className={styles.letters}>MA</span>
              <span className={styles.digits}>2025</span>
            </div>
            <div className={styles.plateBottom}>Software engineer</div>
          </div>
          </div>
          <p className={styles.caption}>Class of 2025. Built from CSS.</p>
        </div>
      </div>

      <dl className={`wrap ${styles.facts}`}>
        {facts.map((f, i) => (
          <div key={f.value} className={styles.fact} data-reveal="up" style={{ "--i": i } as CSSProperties}>
            <dt>
              <span className="sr-only">{f.value}</span>
              <span data-count={f.count} data-suffix={f.suffix} aria-hidden="true">{f.value}</span>
            </dt>
            <dd>{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
