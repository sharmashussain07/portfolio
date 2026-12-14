import Nav from "@/components/Nav";
import HeroAnimated from "@/components/HeroAnimated";
import MotionReveal from "@/components/MotionReveal";
import { StaggerContainer, StaggerItem } from "@/components/StaggerGroup";
import {
  profile,
  navigation,
  socialLinks,
  email,
  skills,
  featuredProjects,
  achievements,
  experience,
  personalProjects,
  getAssetPath,
  type Project,
} from "@/data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function Heading({ n, title, blurb }: { n: string; title: string; blurb?: string }) {
  return (
    <div className="sec-head">
      <div className="sec-num">{n}</div>
      <div>
        <h2>{title}</h2>
        {blurb && <p className="muted">{blurb}</p>}
      </div>
    </div>
  );
}

function Tags({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="tags mono">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Links({ p }: { p: Project }) {
  if (!p.sourceUrl && !p.demoUrl && !p.privateLabel) return null;
  return (
    <div className="links mono">
      {p.sourceUrl && (
        <a href={p.sourceUrl} {...ext}>
          SOURCE ↗
        </a>
      )}
      {p.demoUrl && (
        <a href={p.demoUrl} {...ext}>
          LIVE DEMO ↗
        </a>
      )}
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
        {/* Animated Hero Section */}
        <HeroAnimated profile={profile} social={social} />

        {/* Selected Work */}
        <section id="work" className="work-section">
          <div className="work-grid">
            {/* Left Column: Sticky Section Head */}
            <div className="block-head">
              <MotionReveal>
                <div className="sec-num">02</div>
                <h2>Selected projects</h2>
                <p className="muted">What I&rsquo;m building now and my featured projects.</p>
              </MotionReveal>
            </div>

            {/* Right Column: Project Items */}
            <div className="block-body">
              {featuredProjects.map((p, i) => (
                <MotionReveal key={p.id} delay={i * 0.1}>
                  <article className="project-item">
                    {/* Left: Project Preview Shot with Status Badge */}
                    <div className="project-shot">
                      {p.badge && <div className="badge-building mono">{p.badge}</div>}
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={getAssetPath(p.image)}
                          alt={`${p.title} preview`}
                          loading="lazy"
                        />
                      ) : (
                        <span className="mono">{p.title}</span>
                      )}
                    </div>

                    {/* Right: Project Information, Capabilities & Tech Stack */}
                    <div className="project-info">
                      <div className="idx-line mono">
                        <span className="p-num">{p.projectNumber || `P-0${i + 1}`}</span>
                        <span className="p-meta">
                          {p.year}
                          {p.status ? ` · ${p.status.toUpperCase()}` : ""}
                        </span>
                      </div>
                      <h3>{p.title}</h3>
                      {p.subtitle && <p className="sub">{p.subtitle}</p>}
                      {p.category && !p.subtitle && <div className="sub mono red">{p.category}</div>}
                      {p.description && <p className="desc">{p.description}</p>}
                      {p.bullets && (
                        <ul className="pts">
                          {p.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                      {(p.team || (p.technologies && p.technologies.length > 0)) && (
                        <div className="kv mono">
                          {p.team && (
                            <div className="kv-item">
                              <span className="kv-k">Team</span>
                              <span className="kv-v">{p.team}</span>
                            </div>
                          )}
                          {p.technologies && p.technologies.length > 0 && (
                            <div className="kv-item">
                              <span className="kv-k">Stack</span>
                              <div className="kv-tags">
                                {p.technologies.map((t) => (
                                  <span key={t} className="tag">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                      <Links p={p} />
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Core Technical Competencies */}
        <section id="skills">
          <MotionReveal>
            <Heading n="03" title="Core technical competencies" />
          </MotionReveal>
          <StaggerContainer className="skills" stagger={0.08}>
            {skills.map((s) => (
              <StaggerItem key={s.marker} className="tile">
                <div className="mono tile-top">
                  <span>{s.marker}</span>
                  <span>{s.category.toUpperCase()}</span>
                </div>
                <h3>{s.title}</h3>
                <ul className="skill-list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Achievements */}
        <section id="achievements">
          <MotionReveal>
            <Heading n="04" title="Achievements" />
          </MotionReveal>
          {achievements.map((a) => (
            <MotionReveal key={a.event}>
              <div className="award">
                <div className="big red">{a.headline}</div>
                <div className="award-card">
                  <div className="mono muted">
                    {a.event.toUpperCase()}
                    {a.date ? ` — ${a.date.toUpperCase()}` : ""}
                  </div>
                  <h3>
                    {a.event} — {a.result}
                  </h3>
                  {a.description && <p className="muted">{a.description}</p>}
                  <span className="badge mono">WINNER</span>
                  {a.image && (
                    <div className="award-photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getAssetPath(a.image)}
                        alt={`${a.event} Winner Certificate`}
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </div>
            </MotionReveal>
          ))}
        </section>

        {/* Technical Experience */}
        <section id="experience">
          <MotionReveal>
            <Heading n="05" title="Technical experience" />
          </MotionReveal>
          <StaggerContainer className="rows" stagger={0.09}>
            {experience.map((e) => (
              <StaggerItem key={e.title} className="row">
                <div className="mono muted">{e.period}</div>
                <div>
                  <h3>{e.title}</h3>
                  {e.organisation && <div className="muted">{e.organisation}</div>}
                </div>
                <p>{e.description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Personal Projects */}
        <section id="projects" className="projects-section">
          <div className="work-grid">
            <div className="block-head">
              <MotionReveal>
                <div className="sec-num">06</div>
                <h2>Personal projects</h2>
                <p className="muted">Side projects, AI platforms, and full-stack builds.</p>
              </MotionReveal>
            </div>

            <div className="block-body">
              {personalProjects
                .filter((p) => p.featured)
                .map((p) => {
                  const href = p.demoUrl || p.sourceUrl || "#projects";
                  return (
                    <MotionReveal key={p.id}>
                      <a
                        className="card featured-personal-card"
                        href={href}
                        {...(href.startsWith("http") ? ext : {})}
                      >
                        <div className="card-top mono">
                          <span className="red">{p.category?.toUpperCase() || "FEATURED PROJECT"}</span>
                          {p.status && <span className="muted">{p.status.toUpperCase()}</span>}
                        </div>
                        <div className="featured-personal-head">
                          <h4>{p.title}</h4>
                          {p.subtitle && <p className="featured-sub">{p.subtitle}</p>}
                        </div>
                        {p.description && <p className="card-desc">{p.description}</p>}
                        {p.bullets && (
                          <ul className="pts featured-pts">
                            {p.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        )}
                        <div className="foot">
                          <span className="tags">
                            {p.technologies?.map((t) => (
                              <span key={t} className="tag">
                                {t}
                              </span>
                            ))}
                          </span>
                          <span className="card-arrow mono" aria-hidden="true">
                            GITHUB ↗
                          </span>
                        </div>
                      </a>
                    </MotionReveal>
                  );
                })}

              <StaggerContainer className="personal" stagger={0.08}>
                {personalProjects
                  .filter((p) => !p.featured)
                  .map((p) => {
                    const href = p.demoUrl || p.sourceUrl || "#projects";
                    return (
                      <StaggerItem key={p.id} className="personal-item">
                        <a
                          className="card"
                          href={href}
                          {...(href.startsWith("http") ? ext : {})}
                        >
                          <span className="mono muted card-cat">
                            {p.category || "PROJECT"}
                          </span>
                          <h4>{p.title}</h4>
                          {p.description && <p className="card-desc">{p.description}</p>}
                          <div className="foot">
                            <span className="tags">
                              {p.technologies?.map((t) => (
                                <span key={t} className="tag">
                                  {t}
                                </span>
                              ))}
                            </span>
                            <span className="card-arrow" aria-hidden="true">
                              ↗
                            </span>
                          </div>
                        </a>
                      </StaggerItem>
                    );
                  })}
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="contact">
          <MotionReveal>
            <div className="meta mono">
              <span className="red">07 — CONTACT</span>
            </div>
            <h2 className="closer">
              <span className="line-mask">
                <span>Let&rsquo;s build</span>
              </span>
              <span className="line-mask">
                <span>
                  something<span className="red">.</span>
                </span>
              </span>
            </h2>
            <a className="mail" href={`mailto:${email}`}>
              {email}
            </a>
            <div className="cta mono">
              {social.map((s) => (
                <a key={s.label} className="btn" href={s.url} {...linkAttrs(s.url)}>
                  {s.label.toUpperCase()} ↗
                </a>
              ))}
            </div>
          </MotionReveal>
        </section>
      </main>

      <MotionReveal duration={0.6}>
        <footer>
          <span className="mono">
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a className="mono" href="#about">
            BACK TO TOP ↑
          </a>
        </footer>
      </MotionReveal>
    </>
  );
}
