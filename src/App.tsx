import { useEffect } from "react";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { LayoutGroup, MotionConfig, motion } from "framer-motion";
import { ThemeProvider } from "./ThemeContext";
import { ToastProvider } from "./ToastContext";
import { NoiseOverlay } from "./components/NoiseOverlay";
import { CursorSpotlight } from "./components/CursorSpotlight";
import { CmdKPalette } from "./components/CmdKPalette";
import { Dock } from "./components/Dock";
import { ProjectCard } from "./components/ProjectCard";
import { ExperienceTile } from "./components/ExperienceTile";
import { OverlayProvider } from "./components/OverlayContext";
import { EXPERIENCE, PROFILE, PROJECTS, SKILLS } from "./data";

const portraitSrc = `${import.meta.env.BASE_URL}ankitha-portrait.jpg`;
const linkedinUrl = PROFILE.linkedin.startsWith("http")
  ? PROFILE.linkedin
  : `https://${PROFILE.linkedin}`;

const HIGHLIGHTS = [
  { value: "99.9%", label: "platform availability sustained" },
  { value: "30+", label: "production incidents resolved" },
  { value: "35%", label: "faster restoration time" },
];
const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      autoRaf: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
    });
    return () => lenis.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="portfolio">
        <OverlayProvider>
          <ThemeProvider>
            <ToastProvider>
              <div className="portfolio-shell">
                <NoiseOverlay />
                <CursorSpotlight />
                <header className="site-nav">
                  <a className="site-brand" href="#top" aria-label={`${PROFILE.name}, home`}>
                    <span className="site-brand-mark">AN</span>
                    <span className="site-brand-copy">
                      <strong>{PROFILE.name}</strong>
                      <small>{PROFILE.role}</small>
                    </span>
                  </a>
                  <nav className="site-nav-links" aria-label="Main navigation">
                    <a href="#work">Work <span>0{PROJECTS.length}</span></a>
                    <a href="#about">About</a>
                    <a href="#experience">Experience</a>
                  </nav>
                  <a className="nav-contact" href={`mailto:${PROFILE.email}`}>
                    Let&apos;s talk <ArrowUpRight size={15} strokeWidth={1.7} />
                  </a>
                </header>

                <main>
                  <motion.section
                    id="top"
                    className="hero-section"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    <div className="hero-atmosphere" aria-hidden="true">
                      <div className="hero-grid-lines" />
                      <div className="hero-glow" />
                      <div className="hero-light-bars"><span /><span /></div>
                    </div>
                    <div className="hero-content">
                      <p className="eyebrow hero-eyebrow">
                        <span className="availability-dot" />
                        Software engineer <i /> {PROFILE.timezone}
                      </p>
                      <div className="hero-grid">
                        <div className="hero-copy">
                          <h1>
                            Thoughtful software.
                            <br />
                            <em>Lasting impact.</em>
                          </h1>
                          <p className="hero-summary">{PROFILE.summary}</p>
                          <div className="hero-actions">
                            <a className="button-primary" href="#work">
                              Explore selected work <ArrowDown size={16} />
                            </a>
                            <a className="button-quiet" href={`mailto:${PROFILE.email}`}>
                              <Mail size={15} /> Say hello
                            </a>
                          </div>
                        </div>

                        <motion.aside
                          className="hero-visual portrait-visual"
                          aria-label="Portrait of Ankitha Nelaturi"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.25, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <motion.div
                            className="portrait-card"
                            whileHover={{ rotateX: 1.2, rotateY: -1.6, y: -4 }}
                            transition={{ type: "spring", stiffness: 220, damping: 24 }}
                            style={{ transformPerspective: 1200 }}
                          >
                            <figure className="portrait-frame">
                              <img
                                src={portraitSrc}
                                alt="Ankitha smiling in front of an illustrated mural, crimson arches, and a red railing."
                                fetchPriority="high"
                                decoding="async"
                              />
                              <figcaption className="portrait-caption">
                                <span className="portrait-caption-mark" aria-hidden="true" />
                                <span className="portrait-caption-name">ANKITHA NELATURI</span>
                                <span className="portrait-caption-role">SOFTWARE / CLOUD / PRODUCT</span>
                              </figcaption>
                            </figure>
                            <div className="portrait-card-meta">
                              <span><i /> DUBLIN, IRELAND</span>
                              <span>JAVA · AWS · SYSTEMS</span>
                            </div>
                            <span className="portrait-stamp" aria-hidden="true">AN / 01</span>
                          </motion.div>
                        </motion.aside>
                      </div>
                      <div className="hero-foot">
                        <span>BACKEND · CLOUD · PRODUCT ENGINEERING</span>
                        <a href="#work">Scroll to explore <span className="hero-foot-line" /></a>
                      </div>
                    </div>
                  </motion.section>

                  <section id="work" className="work-section section-shell">
                    <div className="section-heading">
                      <div>
                        <p className="eyebrow"><span>01</span> / Selected work</p>
                        <h2>Useful things,<br /><em>built carefully.</em></h2>
                      </div>
                      <p className="section-intro">
                        A selection of verified projects—from cloud deployments to practical APIs.
                        Open a case study for the implementation details.
                      </p>
                    </div>
                    <div className="work-grid">
                      {PROJECTS.map((project, index) => (
                        <ProjectCard key={project.id} p={project} index={index} />
                      ))}
                    </div>
                  </section>

                  <section className="impact-section" aria-label="Selected engineering outcomes">
                    <div className="impact-inner">
                      <p className="eyebrow"><span>02</span> / Selected outcomes <i>· Fenergo</i></p>
                      <div className="impact-grid">
                        {HIGHLIGHTS.map((highlight) => (
                          <motion.div
                            className="impact-item"
                            key={highlight.value}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ type: "spring", stiffness: 220, damping: 24 }}
                          >
                            <strong>{highlight.value}</strong>
                            <span>{highlight.label}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section id="about" className="about-section section-shell">
                    <div className="about-intro">
                      <div>
                        <p className="eyebrow"><span>03</span> / About</p>
                        <h2>Curiosity, craft,<br /><em>and follow-through.</em></h2>
                      </div>
                      <div className="about-copy">
                        <p>{PROFILE.tagline}</p>
                        <p>
                          I enjoy the full arc of engineering: understanding the problem,
                          shaping a maintainable solution, and staying close to it in production.
                        </p>
                      </div>
                    </div>
                    <div className="about-details">
                      <div className="about-current">
                        <p className="eyebrow">Currently</p>
                        <h3>{EXPERIENCE[0].title}</h3>
                        <p>{EXPERIENCE[0].company} <span>·</span> {EXPERIENCE[0].period}</p>
                        <div className="about-location"><MapPin size={14} /> {PROFILE.timezone}</div>
                      </div>
                      <div className="about-skills">
                        <p className="eyebrow">Tools I work with</p>
                        <div className="skill-cloud">
                          {[...SKILLS.languages.slice(0, 6), ...SKILLS.frameworks.slice(0, 5), ...SKILLS.cloudDevops.slice(0, 3)].map((skill) => (
                            <span key={skill}>{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  <section id="experience" className="experience-section section-shell">
                    <div className="section-heading experience-heading">
                      <div>
                        <p className="eyebrow"><span>04</span> / Experience</p>
                        <h2>Work that keeps<br /><em>getting better.</em></h2>
                      </div>
                      <p className="section-intro">
                        Product engineering, production support, and continuous learning across
                        teams and technologies.
                      </p>
                    </div>
                    <ExperienceTile />
                  </section>

                  <section id="contact" className="contact-section section-shell">
                    <p className="eyebrow"><span>05</span> / Next chapter</p>
                    <div className="contact-main">
                      <h2>Let&apos;s make<br /><em>something matter.</em></h2>
                      <div className="contact-details">
                        <p>Open to Dublin roles in software engineering and customer support.</p>
                        <a className="contact-email" href={`mailto:${PROFILE.email}`}>
                          {PROFILE.email} <ArrowUpRight size={18} />
                        </a>
                        <div className="social-links">
                          <a href={linkedinUrl} target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> LinkedIn</a>
                          <a href="https://github.com/nelaturiankitha" target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> GitHub</a>
                        </div>
                      </div>
                    </div>
                  </section>
                </main>

                <footer className="site-footer">
                  <a href="#top">{PROFILE.name}<span> · {PROFILE.role}</span></a>
                  <span>© {CURRENT_YEAR} · Built with care</span>
                  <a href="#top">Back to top <ArrowUpRight size={13} /></a>
                </footer>
              </div>
              <Dock />
              <CmdKPalette />
            </ToastProvider>
          </ThemeProvider>
        </OverlayProvider>
      </LayoutGroup>
    </MotionConfig>
  );
}
