import CopyEmail from "@/components/CopyEmail";
import ContactForm from "@/components/ContactForm";
import Frames from "@/components/Frames";
import Motion from "@/components/Motion";
import { content as C } from "@/content";

// One span per word, so the statement can light up as you scroll.
const words = (text: string) =>
  text.split(/(\s+)/).map((part, i) =>
    !part || /^\s+$/.test(part) ? part : (
      <span className="w" key={i}>
        {part}
      </span>
    ),
  );

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Home() {
  const at = C.about.indexOf(C.highlight);
  const { contact } = C;

  return (
    <>
      <div className="drive" aria-hidden="true">
        <b />
      </div>
      <nav className="nav" aria-label="Sections">
        <a className="wide" href="#top">Home</a>
        <a href="#skills">Skills</a>
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
        <a className="cv" href={contact.cv} {...external}>CV</a>
      </nav>

      <main>
        <header className="hero" id="top">
          <div className="pin">
            <div className="road" aria-hidden="true">
              <i />
            </div>
            <h1 className="name">
              {C.name.split(" ").map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </h1>
            <div className="platewrap" aria-hidden="true">
              <div className="drop">
                <div className="plate">
                  <div className="band">
                    <span>EGYPT</span>
                    <span lang="ar">مصر</span>
                  </div>
                  <div className="body">
                    <div className="digits" dir="ltr">
                      {C.plate.digits.map((d, i) => (
                        <i key={i}>{d}</i>
                      ))}
                    </div>
                    <div className="split" />
                    <div className="letters" dir="rtl" lang="ar">
                      {C.plate.letters.map((l, i) => (
                        <i key={i}>{l}</i>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="det">
                  <b>{C.role}</b>
                </div>
                <div className="beam" />
              </div>
            </div>
            <p className="sub">{C.intro}</p>
            <div className="acts">
              <a className="btn solid" href={contact.cv} {...external}>Download CV</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
            <div className="flash" aria-hidden="true" />
          </div>
        </header>

        <section className="say" id="about">
          <div className="pin">
            <p id="say">
              {at > -1 && C.highlight ? (
                <>
                  {words(C.about.slice(0, at))}
                  <span className="mark">{words(C.highlight)}</span>
                  {words(C.about.slice(at + C.highlight.length))}
                </>
              ) : (
                words(C.about)
              )}
            </p>
          </div>
        </section>

        <div className="strip" aria-hidden="true">
          <div className="band2">
            <div className="row">
              {[...C.band, ...C.band, ...C.band].map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <section className="skills" id="skills">
          <h2>What I work with</h2>
          <div className="stack">
            {C.skills.map((s, i) => (
              <article className={`card tone${i % 4}`} key={s.title}>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="trip" id="process">
          <h2>How I work</h2>
          <div className="way" id="way">
            <svg id="roadsvg" aria-hidden="true">
              <path id="pbase" fill="none" stroke="#24366B" strokeWidth="44" strokeLinecap="round" />
              <path id="pdone" fill="none" stroke="#15CBA5" strokeWidth="10" strokeLinecap="round" />
              <path id="pdash" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="16 18" opacity=".75" />
              <g id="car" opacity="0">
                <rect x="-27" y="-15" width="54" height="30" rx="11" fill="#FFC229" />
                <rect x="4" y="-11" width="12" height="22" rx="4" fill="#0B1238" />
                <rect x="-18" y="-11" width="8" height="22" rx="3" fill="#0B1238" />
                <circle cx="24" cy="-9" r="3" fill="#fff" />
                <circle cx="24" cy="9" r="3" fill="#fff" />
              </g>
            </svg>
            <ol id="stops">
              {C.process.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="more" id="work">
          <div className="pin">
            <h2>Things I&apos;ve built</h2>
            <div className="track" id="track">
              {C.projects.map((p, i) => (
                <article className={`panel p${i % 5}`} key={p.name}>
                  <div>
                    <h3>{p.name}</h3>
                    <p className="role">{p.role}</p>
                    <p>{p.text}</p>
                    <ul className="tags">
                      {p.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <div className="acts">
                      {p.live && <a className="btn" href={p.live} {...external}>Open it</a>}
                      {p.code && <a className="btn" href={p.code} {...external}>Code</a>}
                    </div>
                  </div>
                  <Frames images={p.images} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="exp" id="experience">
          <div className="inner">
            <h2>Experience</h2>
            <div className="line" id="line">
              <div className="fill" id="fill" />
              {C.experience.map((j) => (
                <div className="job" key={j.title}>
                  <h3>{j.title}</h3>
                  <p className="when">{j.when}</p>
                  <p>{j.text}</p>
                </div>
              ))}
            </div>
            <p className="langs">Languages: {C.languages}</p>
            <ul className="certs" aria-label="Certificates">
              {C.certificates.map((c) => (
                <li key={c.href}>
                  <a href={c.href} {...external}>{c.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="talk" id="contact">
          <h2 id="big">Let&apos;s talk</h2>
          <p>{contact.text}</p>
          <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>
          {contact.phone && (
            <a className="phone" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          )}
          <div className="acts">
            <CopyEmail email={contact.email} />
            <a className="btn" href={contact.cv} {...external}>Download CV</a>
            <a className="btn" href={contact.github} {...external}>GitHub</a>
            <a className="btn" href={contact.linkedin} {...external}>LinkedIn</a>
          </div>
          <ContactForm />
          <footer>
            {C.name}, {contact.city}
          </footer>
        </section>
      </main>

      <Motion />
    </>
  );
}
