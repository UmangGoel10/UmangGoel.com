import Image from "next/image";
import { Contributions } from "./contributions";
import { Greeting } from "./greeting";
import { Icon } from "./icons";
import { PortfolioIndex } from "./portfolio-index";
import { achievements, experience, profile, stack } from "./portfolio";
import { ProjectSection } from "./project-section";

const credentials = [
  { icon: "graduation", tone: "blue", title: "BITS Pilani, Goa", detail: "B.E. Computer Science · ’28" },
  { icon: "trophy", tone: "orange", title: "ICPC Regionalist", detail: "Qualified for 2026 Regionals" },
  { icon: "terminal", tone: "green", title: "AI Vertical Head", detail: "Developers’ Society" },
];

export default function Home() {
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="site-rail">
        <div className="rail-brand">
          <a className="wordmark" href="#about">
            <span className="brand-mark" aria-hidden="true">ug</span> Umang Goel
          </a>
        </div>
        <PortfolioIndex />
        <div className="rail-links">
          <a href={profile.github} aria-label="GitHub"><Icon name="github" size={20} /></a>
          <a href={profile.linkedin} aria-label="LinkedIn"><Icon name="linkedin" size={19} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={19} /></a>
        </div>
      </header>

      <main className="wrap">
        <section className="hero" id="about" aria-labelledby="hero-title">
          <div className="hero-toolbar">
            <p className="hero-label"><span /> Software & AI systems</p>
            <Greeting />
          </div>
          <div className="hero-copy">
            <h1 id="hero-title">Umang Goel<span>.</span></h1>
            <p className="intro">I study computer science at BITS Pilani, Goa. My work spans what agents remember, how to route between models, and what it takes to run them on a phone.</p>
            <div className="hero-actions">
              <a className="hero-project-link" href="#projects">Explore my work <Icon name="down" size={17} /></a>
              <a className="hero-contact-link" href="#contact">Get in touch <Icon name="upRight" size={15} /></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-image">
              <Image src="/art/umang.webp" alt="Umang Goel smiling outdoors" width={200} height={200} unoptimized preload />
            </div>
            <figcaption><Icon name="pin" size={13} /> Based in Goa, India</figcaption>
          </figure>

          <ul className="credentials" aria-label="Credentials">
            {credentials.map(({ icon, tone, title, detail }) => (
              <li key={title}>
                <div className={`credential-icon tone-${tone}`}><Icon name={icon} size={20} /></div>
                <div><strong>{title}</strong><span>{detail}</span></div>
              </li>
            ))}
          </ul>
        </section>

        <ProjectSection />

        <section id="experience" className="section" aria-labelledby="experience-title">
          <div className="section-heading"><h2 id="experience-title">Experience</h2></div>
          <div className="experience-list">
            {experience.map((item) => (
              <details className="experience-row" key={item.organization}>
                <summary>
                  <span className={`experience-mark tone-${item.tone}`}>{item.initials}</span>
                  <span className="experience-primary"><strong>{item.role}</strong><span>{item.organization}</span></span>
                  <span className="experience-date">{item.dates}</span>
                  <span className="experience-chevron"><Icon name="chevron" size={18} /></span>
                </summary>
                <div className="experience-detail"><p>{item.description}</p><p>{item.detail}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section id="achievements" className="section" aria-labelledby="achievements-title">
          <div className="section-heading"><h2 id="achievements-title">Achievements</h2></div>
          <ul className="achievement-grid">
            {achievements.map((achievement) => (
              <li className={`achievement tone-${achievement.tone}`} key={achievement.title}>
                <span className="achievement-symbol" aria-hidden="true">{achievement.symbol}</span>
                <h3>{achievement.href ? <a href={achievement.href}>{achievement.title}<Icon name="upRight" size={16} /></a> : achievement.title}</h3>
                <p>{achievement.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <Contributions />

        <section id="uses" className="section" aria-labelledby="uses-title">
          <div className="section-heading"><h2 id="uses-title">What I <em>use</em></h2></div>
          <div className="stack-grid">
            {stack.map(({ label, tone, tools }) => (
              <div key={label} className={`stack-group tone-${tone}`}>
                <h3>{label}</h3>
                <ul className="tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-panel" aria-labelledby="contact-title">
          <div className="contact-content">
            <h2 id="contact-title">Let’s <em>talk.</em></h2>
            <p>Have a project in mind or want to talk about AI systems? I’d love to hear from you.</p>
            <div className="contact-actions">
              <a className="button button-dark" href={`mailto:${profile.email}`}><Icon name="mail" /> Email me <Icon name="upRight" size={15} /></a>
              <a className="button button-light" href={profile.github}><Icon name="github" /> GitHub</a>
              <a className="button button-light" href={profile.linkedin}><Icon name="linkedin" /> LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <span>Umang Goel</span>
        <a className="text-link" href="#about">Back to top <Icon name="up" size={16} /></a>
      </footer>
    </div>
  );
}
