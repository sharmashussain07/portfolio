import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { profile, navigation, socialLinks, email, skills, featuredProjects, achievements, experience, personalProjects, getAssetPath, type Project } from "@/data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Heading({ n, title, blurb }: { n: string; title: string; blurb?: string }) {
  return (
    <div className="sec-head">
      <div className="sec-num">{n}</div>
      <div><h2>{title}</h2>{blurb && <p className="muted">{blurb}</p>}</div>
    </div>
  );
}

function Tags({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return <ul className="tags mono">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

function Links({ p }: { p: Project }) {
  if (!p.sourceUrl && !p.demoUrl && !p.privateLabel) return null;
  return (
    <div className="links mono">
      {p.sourceUrl && <a href={p.sourceUrl} {...ext}>SOURCE ↗</a>}
      {p.demoUrl && <a href={p.demoUrl} {...ext}>LIVE DEMO ↗</a>}
      {p.privateLabel && <span className="muted">{p.privateLabel}</span>}
    </div>
  );
}

export default function Home() {
  const social = socialLinks.filter((s) => s.enabled && s.url);
  const linkAttrs = (u: string) => (u.startsWith("http") ? ext : {});
  return (
    <>
      <Nav items={navigation} name={profile.name} />
      <main>
        <section id="about" className="hero">
          <div className="meta mono"><span className="red">01 — INTRODUCTION</span><span>{profile.role}</span><span>{profile.location}</span></div>
          <div className="hero-grid">
            <div className="hero-text">
              <h1>{profile.first}<br />{profile.last}<span className="red">.</span></h1>
              <p className="lead">{profile.bio}</p>
              <p className="status mono"><span className="dot" />{profile.currentStatus.toUpperCase()}</p>
            </div>
            <figure className="portrait">
              {profile.portrait
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={getAssetPath(profile.portrait)} alt={`Portrait of ${profile.name}`} />
                : <div className="initials" aria-hidden="true">SH</div>}
            </figure>
          </div>
          <dl className="facts">
            {profile.facts.map((f) => <div key={f.label}><dt className="mono">{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
          <div className="cta mono">
            <a className="btn solid" href="#work">SEE MY WORK ↓</a>
            {social.map((s) => <a key={s.label} className="btn" href={s.url} {...linkAttrs(s.url)}>{s.label.toUpperCase()} ↗</a>)}
            {profile.resume && <a className="btn" href={getAssetPath(profile.resume)} {...ext}>RESUME ↗</a>}
          </div>
        </section>

        <section id="work">
          <Heading n="02" title="Selected projects" blurb="Work that shows how I build." />
          {featuredProjects.map((p, i) => (
            <Reveal key={p.id}>
              <article className="feature">
                <div className="shot">
                  {p.image
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={getAssetPath(p.image)} alt={`${p.title} screenshot`} loading="lazy" />
                    : <span className="mono">{p.title}</span>}
                </div>
                <div className="info">
                  <div className="mono muted">{String(i + 1).padStart(2, "0")}{p.status ? ` / ${p.status.toUpperCase()}` : ""}</div>
                  <h3>{p.title}</h3>
                  {p.category && <div className="mono red">{p.category}</div>}
                  {p.description && <p>{p.description}</p>}
                  {p.bullets && <ul className="bul">{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                  {p.role && <p className="muted">Role: {p.role}</p>}
                  <Tags items={p.technologies} />
                  <Links p={p} />
                </div>
              </article>
            </Reveal>
          ))}
        </section>

        <section id="skills">
          <Heading n="03" title="Core technical competencies" />
          <div className="skills">
            {skills.map((s) => (
              <Reveal key={s.marker} className="tile">
                <div className="mono tile-top"><span>{s.marker}</span><span>{s.category.toUpperCase()}</span></div>
                <h3>{s.title}</h3>
                <p>{s.items.join(", ")}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="achievements">
          <Heading n="04" title="Achievements" />
          {achievements.map((a) => (
            <Reveal key={a.event}>
              <div className="award">
                <div className="big red">{a.headline}</div>
                <div className="award-card">
                  <div className="mono muted">{a.event.toUpperCase()}</div>
                  <h3>{a.event} — {a.result}</h3>
                  <span className="badge mono">WINNER</span>
                </div>
              </div>
            </Reveal>
          ))}
        </section>

        <section id="experience">
          <Heading n="05" title="Technical experience" />
          <div className="rows">
            {experience.map((e) => (
              <Reveal key={e.title} className="row">
                <div className="mono muted">{e.period}</div>
                <div><h3>{e.title}</h3>{e.organisation && <div className="muted">{e.organisation}</div>}</div>
                <p>{e.description}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects">
          <Heading n="06" title="Personal projects" />
          <div className="cards">
            {personalProjects.map((p) => (
              <Reveal key={p.id} className="card">
                <div className="mono muted">PROJECT</div>
                <h3>{p.title}</h3>
                {p.description && <p>{p.description}</p>}
                <Tags items={p.technologies} />
                <Links p={p} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="meta mono"><span className="red">07 — CONTACT</span></div>
          <h2 className="closer">Let&rsquo;s build<br />something<span className="red">.</span></h2>
          <a className="mail" href={`mailto:${email}`}>{email}</a>
          <div className="cta mono">{social.map((s) => <a key={s.label} className="btn" href={s.url} {...linkAttrs(s.url)}>{s.label.toUpperCase()} ↗</a>)}</div>
        </section>
      </main>
      <footer>
        <span className="mono">© {new Date().getFullYear()} {profile.name}</span>
        <a className="mono" href="#about">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}
