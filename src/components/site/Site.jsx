import { Fragment } from "react";
import Image from "next/image";
import { site } from "@/content/site";
import { CopyEmail, Navigation, LocalTime, Sky } from "./client";

const Arrow = () => (
  <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);
const External = () => (
  <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2.5 13.5 13 3M3.5 3H13v9.5" />
  </svg>
);
const Down = () => (
  <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M8 2v12M3 9l5 5 5-5" />
  </svg>
);

function AboutText({ c }) {
  return (
    <>
      {c.about.body.map((b) => <p key={b} className="about-body">{b}</p>)}
      <dl className="about-facts">
        {c.about.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
      </dl>
      {c.cvHref && <a className="btn btn-line" href={c.cvHref}>{c.about.cv}<Down /></a>}
    </>
  );
}

// Native radio selection keeps the project switcher keyboard-accessible before hydration.
function ProjectGallery({ work }) {
  return (
    <div className="project-gallery" role="radiogroup" aria-labelledby="work-title">
      {work.groups.map((group, groupIndex) => (
        <Fragment key={group.title}>
          <h3 className="project-group">{group.title}</h3>
          {group.items.map((project, index) => (
            <Fragment key={project.slug}>
              <input
                className="project-select"
                type="radio"
                name="project"
                id={`select-${project.slug}`}
                aria-controls={`p-${project.slug}`}
                defaultChecked={groupIndex === 0 && index === 0}
              />
              <label className="project-choice" htmlFor={`select-${project.slug}`} id={`name-${project.slug}`}>
                {project.title}
                <Arrow />
              </label>
              <article className="project" id={`p-${project.slug}`} aria-labelledby={`name-${project.slug}`}>
                {project.screens ? (
                  <div className={`project-media screens ${project.slug}`} role="img" aria-label={project.alt}>
                    {project.screens.map(src => (
                      <Image key={src} src={src} alt="" width={320} height={696} unoptimized />
                    ))}
                  </div>
                ) : (
                  <div className="project-media">
                    <Image src={project.image} alt="" fill unoptimized />
                  </div>
                )}
                <div className="project-caption">
                  <h4>{project.kind}</h4>
                  <span>{project.role}</span>
                </div>
                <p className="project-summary">{project.summary}</p>
                <div className="project-notes">
                  <p>{project.stack.join(" · ")}</p>
                  {project.href && (
                    <a href={project.href} target="_blank" rel="noopener">
                      {new URL(project.href).hostname}<External />
                    </a>
                  )}
                </div>
              </article>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

export function Site({ locale }) {
  const c = site[locale];
  const [qIntro, qWork, qAbout, qContact] = c.cues;
  const mailto = `mailto:${c.email}`;

  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <header className="masthead">
        <a className="mark" href={`#${qIntro.id}`}>
          <svg viewBox="0 0 52 32" fill="currentColor" aria-hidden="true">
            <path d="M0 30 15 2h6L6 30zm11 0L26 2h6L17 30zm11 0L37 2l15 28h-7l-8-16-8 16z"/>
          </svg>
          {c.name}
        </a>
        <Navigation cues={c.cues.slice(1)} label={c.nav.aria} />
        <div className="masthead-end">
          {c.social.map((s) => <a className="profile-link" key={s.label} href={s.href} rel="me noopener" target="_blank">{s.label}<External /></a>)}
          <a className="lang" href={c.otherLocale.href} hrefLang={c.otherLocale.lang} lang={c.otherLocale.lang}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>
            </svg>
            {c.otherLocale.label}
          </a>
        </div>
      </header>

      <main id="main">
        <section id={qIntro.id} className="hero" aria-labelledby="hero-title">
          <Sky hero={c.hero} />
          <div className="hero-copy">
            <p className="hero-kicker">{c.hero.role}</p>
            <h1 id="hero-title">
              {c.hero.title.map((w, i) => (
                <span key={w} className={i === c.hero.accent ? "hero-accent" : undefined}>{w} </span>
              ))}
            </h1>
            <p className="hero-line">{c.hero.line}</p>
            <div className="hero-actions">
              <a className="btn btn-solid" href={`#${qWork.id}`}>{c.hero.primary}<Down /></a>
              <a href={mailto} className="btn btn-quiet">{c.hero.secondary}<External /></a>
            </div>
          </div>
          <div className="hero-meta">
            <div className="local" title={c.hero.localTime}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>
              </svg>
              <LocalTime zone={c.hero.timeZone} locale={locale} city={c.hero.city} />
            </div>
          </div>
          <a className="explore" href={`#${qWork.id}`}>{c.hero.explore}<Down /></a>
        </section>

        <section id={qWork.id} className="cue-band work" aria-labelledby="work-title">
          <div className="wrap">
            <h2 id="work-title" className="display">{c.work.title}</h2>
            <ProjectGallery work={c.work} />
          </div>
        </section>

        <section id={qAbout.id} className="cue-band about" aria-labelledby="about-title">
          <span className="legacy-anchor" id={locale === "tr" ? "hizmetler" : "services"} aria-hidden="true" />
          <div className="wrap">
            {c.about.portrait ? (
              <div className="about-grid">
                <div className="portrait">
                  <Image src={c.about.portrait} alt={c.about.portraitNote} width={800} height={1000} sizes="(max-width: 900px) 260px, 40vw" />
                </div>
                <div className="about-copy">
                  <h2 id="about-title" className="display">{c.about.title}</h2>
                  <p className="about-lead">{c.about.lead}</p>
                  <AboutText c={c} />
                </div>
              </div>
            ) : (
              <div className="about-grid about-grid--solo">
                <div className="about-head">
                  <h2 id="about-title" className="display">{c.about.title}</h2>
                  <p className="about-lead">{c.about.lead}</p>
                </div>
                <div className="about-copy">
                  <AboutText c={c} />
                </div>
              </div>
            )}

            {c.about.experience.length > 0 && (<>
            <h3 className="subhead">{c.about.experienceTitle}</h3>
            <ol className="timeline">
              {c.about.experience.map((e) => (
                <li key={e.years}>
                  <span className="num years">{e.years}</span>
                  <div>
                    <h4>{e.role}</h4>
                    <p className="org">{e.org}</p>
                  </div>
                  <p className="timeline-text">{e.text}</p>
                </li>
              ))}
            </ol>

            </>)}

            <h3 className="subhead">{c.about.stackTitle}</h3>
            <dl className="stack">
              {c.about.stack.map((g) => (
                <div key={g.group}>
                  <dt>{g.group}</dt>
                  <dd><ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul></dd>
                </div>
              ))}
            </dl>

            {c.about.quotes.length > 0 && (<>
            <h3 className="subhead">{c.about.quotesTitle}</h3>
            <div className="quotes">
              {c.about.quotes.map((q) => (
                <figure key={q.who}>
                  <blockquote>{q.text}</blockquote>
                  <figcaption>{q.who}, <span>{q.org}</span></figcaption>
                </figure>
              ))}
            </div>
            </>)}
          </div>
        </section>

        <section id={qContact.id} className="cue-band contact" aria-labelledby="contact-title">
          <div className="landscape" aria-hidden="true" />
          <div className="wrap contact-inner">
            <h2 id="contact-title" className="contact-title">{c.contact.title}</h2>
            <p className="contact-text">{c.contact.text}</p>
            <div className="contact-mail">
              <a href={mailto} className="mail-big">{c.email}<Arrow /></a>
              <CopyEmail email={c.email} copy={c.contact.copy} copied={c.contact.copied} />
            </div>
            <ul className="social">
              {c.social.map((s) => (
                <li key={s.label}><a href={s.href} rel="me noopener" target="_blank">{s.label}<External /></a></li>
              ))}
            </ul>
          </div>
          <footer className="wrap footer">
            <a href={`#${qIntro.id}`}>↑ &nbsp; © 2026 {c.name}</a>
            {c.footer.sample && <p>{c.footer.sample}</p>}
            <p>{c.footer.moon}</p>
          </footer>
        </section>
      </main>
    </>
  );
}
