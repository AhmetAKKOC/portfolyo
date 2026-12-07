import Image from "next/image";
import { site } from "@/content/site";
import { CopyEmail, CueNav, JumpLink, LocalTime, MoonDrag, Stage } from "./client";

const Arrow = () => (
  <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 8h12M9 3l5 5-5 5" />
  </svg>
);
const External = () => (
  <svg className="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" />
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

export function Site({ locale }) {
  const c = site[locale];
  const [qIntro, qServices, qWork, qAbout, qContact] = c.cues;
  const mailto = `mailto:${c.email}`;

  return (
    <>
      <a className="skip" href="#main">{c.skip}</a>
      <Stage />

      <header className="masthead">
        <a className="mark" href={locale === "tr" ? "/" : "/en"}>{c.name}</a>
        <div className="masthead-end">
          <a className="lang" href={c.otherLocale.href} hrefLang={c.otherLocale.lang} lang={c.otherLocale.lang}>
            {c.otherLocale.label}
          </a>
          <a className="pill" href={mailto} aria-label={`${c.nav.mailLabel}: ${c.email}`}>{c.email}</a>
        </div>
      </header>

      <main id="main">
        {/* Q1 · night */}
        <section id={qIntro.id} data-cue="0" className="cue-band hero" aria-labelledby="hero-title">
          <MoonDrag hint={c.hero.dragHint}>
            <div className="hero-copy">
              <h1 id="hero-title" className="hero-title">
                <span className="hero-sign">{c.name}</span>
                <span className="hero-kicker">{c.hero.role}</span>
                <span className="hero-role">
                  {c.hero.title.map((w, i) => <span key={w} className={i === c.hero.accent ? "hero-accent" : undefined}>{w}</span>)}
                </span>
              </h1>
              <p className="hero-line">{c.hero.line}</p>
              <div className="hero-actions">
                <a className="btn btn-solid" href={mailto}>{c.hero.primary}<Arrow /></a>
                <JumpLink to={qWork.id} className="btn btn-quiet">{c.hero.secondary}<Down /></JumpLink>
              </div>
            </div>
            <div className="hero-meta">
              <p className="meta-cell">
                <span className="meta-k">{c.hero.localTime}</span>
                <span className="meta-v"><LocalTime zone={c.hero.timeZone} locale={locale} city={c.hero.city} /></span>
              </p>
              <ul className="meta-cell meta-social">
                {c.social.map((s) => <li key={s.label}><a href={s.href} rel="me noopener" target="_blank">{s.label}</a></li>)}
              </ul>
              <p className="meta-cell meta-end status"><i aria-hidden="true" />{c.hero.availability}</p>
            </div>
          </MoonDrag>
        </section>

        {/* Q2 · first light */}
        <section id={qServices.id} data-cue="1" className="cue-band services" aria-labelledby="services-title">
          <div className="wrap">
            <header className="band-head">
              <h2 id="services-title" className="display">{c.services.title}</h2>
              <p className="lede">{c.services.intro}</p>
            </header>
            <ol className="service-list">
              {c.services.items.map((s) => (
                <li key={s.name} className="service">
                  <h3>{s.name}</h3>
                  <p className="service-text">{s.text}</p>
                  <ul className="deliver">{s.deliver.map((d) => <li key={d}>{d}</li>)}</ul>
                  {s.span && <p className="span"><span>{c.services.spanLabel}</span>{s.span}</p>}
                </li>
              ))}
            </ol>

            <h3 className="subhead">{c.services.processTitle}</h3>
            <ol className="process">
              {c.services.process.map((p, i) => (
                <li key={p.name}>
                  <span className="process-step">{String(i + 1).padStart(2, "0")}</span>
                  <h4>{p.name}</h4>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Q3 · dawn */}
        <section id={qWork.id} data-cue="2" className="cue-band work" aria-labelledby="work-title">
          <div className="wrap">
            <header className="band-head">
              <h2 id="work-title" className="display">{c.work.title}</h2>
              <p className="lede">{c.work.intro}</p>
            </header>
          </div>
          <div className="work-list">
            {c.work.items.map((w, i) => (
              <article key={w.slug} className="project" aria-labelledby={`p-${w.slug}`}>
                <div className="project-media">
                  {w.image ? (
                    <Image src={w.image} alt={w.alt} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 58vw" priority={i === 0} />
                  ) : (
                    <div className="plate" aria-hidden="true">
                      <span className="plate-num num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="plate-title" lang={w.titleLang ?? "en"}>{w.title}</span>
                      {w.href && <span className="plate-site">{new URL(w.href).hostname.replace(/^www\./, "")}</span>}
                    </div>
                  )}
                </div>
                <div className="project-body">
                  <h3 id={`p-${w.slug}`} className="project-title" lang={w.titleLang ?? "en"}>{w.title}</h3>
                  <p className="project-meta"><span>{w.kind}</span>{w.year && <span className="num">{w.year}</span>}</p>
                  <p className="project-summary">{w.summary}</p>
                  <dl className="facts">
                    <div><dt>{c.work.labels.role}</dt><dd>{w.role}</dd></div>
                    <div><dt>{c.work.labels.stack}</dt><dd>{w.stack.join(" · ")}</dd></div>
                    {w.result && <div><dt>{c.work.labels.result}</dt><dd>{w.result}</dd></div>}
                  </dl>
                  {w.href && (
                    <a className="btn btn-line project-link" href={w.href} target="_blank" rel="noopener">{c.work.labels.visit}<External /></a>
                  )}
                  {w.challenge && <details className="more">
                    <summary>
                      <span className="when-closed">{c.work.labels.open}</span>
                      <span className="when-open">{c.work.labels.close}</span>
                    </summary>
                    <dl className="facts">
                      <div><dt>{c.work.labels.challenge}</dt><dd>{w.challenge}</dd></div>
                      <div><dt>{c.work.labels.approach}</dt><dd>{w.approach}</dd></div>
                    </dl>
                    {w.client && <p className="client">{w.client}</p>}
                  </details>}
                </div>
              </article>
            ))}
            {c.work.sampleNote && <p className="wrap sample-note">{c.work.sampleNote}</p>}
          </div>
        </section>

        {/* Q4 · day */}
        <section id={qAbout.id} data-cue="3" className="cue-band about" aria-labelledby="about-title">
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

        {/* Q5 · blackout, curtain call */}
        <section id={qContact.id} data-cue="4" className="cue-band contact" aria-labelledby="contact-title">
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
            <p>© 2026 {c.name}</p>
            {c.footer.sample && <p>{c.footer.sample}</p>}
            <p>{c.footer.moon}</p>
          </footer>
        </section>
      </main>

      <CueNav cues={c.cues} label={c.nav.aria} />
    </>
  );
}
