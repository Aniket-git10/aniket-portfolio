import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const github = 'https://github.com/Aniket-git10';
const linkedin = 'https://www.linkedin.com/in/aniket-atole-b60533322';
const email = 'aniketatole4@gmail.com';
const base = import.meta.env.BASE_URL;

type IconProps = {
  size?: number;
  strokeWidth?: number;
};

function Icon({
  size = 15,
  strokeWidth = 1.75,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ArrowUpRight = (props: IconProps) => (
  <Icon {...props}>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </Icon>
);

const ArrowDownRight = (props: IconProps) => (
  <Icon {...props}>
    <path d="m7 7 10 10" />
    <path d="M17 7v10H7" />
  </Icon>
);

const ArrowDown = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </Icon>
);

const ArrowUp = (props: IconProps) => (
  <Icon {...props}>
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
  </Icon>
);

const CheckIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M20 6 9 17l-5-5" />
  </Icon>
);

const AsteriskIcon = (props: IconProps) => (
  <Icon size={14} strokeWidth={1.75} {...props}>
    <path d="M12 4v16" />
    <path d="M4 12h16" />
    <path d="m6.34 6.34 11.32 11.32" />
    <path d="m17.66 6.34-11.32 11.32" />
  </Icon>
);

const projects = [
  {
    name: 'OpsForge',
    type: '01 / FULL STACK + AI',
    desc: 'A collaborative workspace for software teams, combining task management, real-time updates and AI assistance.',
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.IO', 'Gemini'],
    details: [
      'Interactive Kanban boards and analytics',
      'Role-based access and real-time collaboration',
      'AI service with a deterministic fallback',
    ],
    repo: github + '/OpsForge',
    live: '',
  },
  {
    name: 'Gesture Tune',
    type: '02 / COMPUTER VISION + AUDIO',
    desc: 'A webcam becomes a musical instrument. Play notes and chords with your hands, entirely in the browser.',
    stack: ['Next.js', 'MediaPipe', 'Web Audio', 'Three.js', 'Vitest'],
    details: [
      'Two-hand tracking and three interaction modes',
      'Nine chord gestures and five instrument sounds',
      'Client-side processing, testing and Vercel deployment',
    ],
    repo: github + '/gesture-tune',
    live: 'https://gesture-tune-zeta.vercel.app/',
  },
];

const galleries = [
  [
    ['ops-dashboard.webp', 'Dashboard'],
    ['ops-landing.webp', 'Landing page'],
    ['ops-analytics.webp', 'Analytics'],
  ],
  [
    ['gesture-demo.gif', 'Live recording'],
    ['finger-mapping.webp', 'Finger mapping'],
    ['gesture-mode.webp', 'Chord recognition'],
    ['circular-dial.webp', 'Circular note dial'],
  ],
];

function Art({ i }: { i: number }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const items = galleries[i];
  const isVideoDemo = i === 1 && active === 0 && playing;
  const file = i === 1 && active === 0 && !playing ? 'finger-mapping.webp' : items[active][0];
  const label = `${projects[i].name} — ${items[active][1]} project preview`;
  const isOps = file.startsWith('ops-');

  return (
    <div className="gallery">
      <a
        href={base + 'projects/' + file}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open full-size ${label}`}
      >
        {isVideoDemo ? (
          <video
            ref={(el) => {
              if (el) {
                el.defaultMuted = true;
                el.muted = true;
              }
            }}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={base + 'projects/finger-mapping.webp'}
            width={720}
            height={432}
            aria-label={label}
          >
            <source src={base + 'projects/gesture-demo.mp4'} type="video/mp4" />
          </video>
        ) : (
          <img
            src={base + 'projects/' + file}
            srcSet={
              isOps
                ? `${base}projects/${file.replace('.webp', '-1100.webp')} 1100w, ${base}projects/${file} 2047w`
                : undefined
            }
            sizes={isOps ? '(max-width: 760px) 90vw, 45vw' : undefined}
            alt={label}
            width={isOps ? 2047 : 1024}
            height={isOps ? 1163 : 579}
            loading="lazy"
            decoding="async"
          />
        )}
      </a>
      <div className="gallery-controls">
        {items.map((item, j) => (
          <button
            key={item[0]}
            type="button"
            aria-pressed={active === j}
            onClick={() => setActive(j)}
          >
            {item[1]}
          </button>
        ))}
        {i === 1 && active === 0 && (
          <button type="button" onClick={() => setPlaying(!playing)}>
            {playing ? 'Pause demo' : 'Play demo'}
          </button>
        )}
      </div>
    </div>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menu]);

  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((e) => {
      if (e.getBoundingClientRect().top < window.innerHeight) e.classList.add('visible');
      else e.classList.add('reveal-pending');
      obs.observe(e);
    });
    return () => obs.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <>
      <header>
        <a className="logo" href="#top">
          Aniket Atole<span>.</span>
        </a>
        <button
          type="button"
          className="menu"
          aria-expanded={menu}
          aria-controls="primary-nav"
          onClick={() => setMenu(!menu)}
        >
          Menu {menu ? '−' : '+'}
        </button>
        <nav id="primary-nav" aria-label="Primary" className={menu ? 'open' : ''}>
          {['Work', 'About', 'Experience', 'Contact'].map((s) => (
            <a key={s} href={'#' + s.toLowerCase()} onClick={() => setMenu(false)}>
              {s}
            </a>
          ))}
          <a className="navcv icon-link" href={base + 'resume.pdf'} download>
            Resume <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="heroText">
            <p className="eyebrow">
              <span className="dot" /> AVAILABLE FOR INTERNSHIPS · PUNE, INDIA
            </p>
            <h1>
              Building software.
              <br />
              <em>Beyond the screen.</em>
            </h1>
            <p className="intro">
              I'm Aniket Atole, a robotics engineering student building full-stack applications and
              interactive experiences with AI and computer vision.
            </p>
            <div className="actions">
              <a className="primary icon-link" href="#work">
                Explore my work <ArrowDownRight size={16} strokeWidth={2} />
              </a>
              <a className="secondary icon-link" href={base + 'resume.pdf'} download>
                Download resume <ArrowDown size={16} strokeWidth={2} />
              </a>
            </div>
          </div>
          <div className="orb" aria-hidden="true">
            <svg viewBox="0 0 400 400">
              {Array.from({ length: 24 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="200"
                  cy="200"
                  rx="155"
                  ry={35 + i * 4}
                  transform={`rotate(${i * 15} 200 200)`}
                  stroke="#d8ff9c"
                  strokeOpacity={0.12 + i * 0.013}
                  fill="none"
                />
              ))}
              <circle cx="200" cy="200" r="5" fill="#d8ff9c" />
            </svg>
            <small>FIG 01 — SYSTEMS IN MOTION</small>
          </div>
        </section>

        <div className="strip">
          <span>FULL STACK DEVELOPMENT</span>
          <AsteriskIcon />
          <span>AI APPLICATIONS</span>
          <AsteriskIcon />
          <span>COMPUTER VISION</span>
        </div>

        <section id="work" className="section">
          <p className="eyebrow reveal">01 / SELECTED WORK</p>
          <h2 className="reveal">Ideas, shipped.</h2>
          <p className="muted">Two projects exploring different sides of software engineering.</p>
          <div className="projects">
            {projects.map((p, i) => (
              <article className="project reveal" key={p.name}>
                <div className="art">
                  <Art i={i} />
                  <small>ACTUAL PROJECT PREVIEWS</small>
                </div>
                <div className="projectbody">
                  <p className="eyebrow">{p.type}</p>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <ul>
                    {p.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="links">
                    <a className="icon-link" href={p.repo} target="_blank" rel="noreferrer">
                      Source code <ArrowUpRight size={15} strokeWidth={2} />
                    </a>
                    {p.live && (
                      <a className="icon-link" href={p.live} target="_blank" rel="noreferrer">
                        Live demo <ArrowUpRight size={15} strokeWidth={2} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section split reveal">
          <div>
            <p className="eyebrow">02 / ABOUT</p>
            <h2>
              Curious by nature.
              <br />
              Builder by choice.
            </h2>
            <figure className="portrait">
              <img
                src={base + 'portrait.webp'}
                srcSet={`${base}portrait-660.webp 660w, ${base}portrait.webp 1536w`}
                sizes="330px"
                alt="Aniket Atole in a blazer"
                width={1056}
                height={1408}
                loading="lazy"
                decoding="async"
              />
              <figcaption>ANIKET ATOLE / PUNE, INDIA</figcaption>
            </figure>
          </div>
          <div>
            <p>
              I'm pursuing a B.Tech in Robotics &amp; Automation at Symbiosis Institute of
              Technology, Pune (2024–2028). I enjoy connecting software with real-world
              interactions, from collaborative web platforms to webcam-based gesture recognition.
            </p>
            <p>
              I'm currently looking for internships in software development, full-stack engineering
              and AI application development.
            </p>
            <div className="skills">
              {Object.entries({
                Languages: 'JavaScript · TypeScript · Python',
                Frontend: 'React · Next.js · Tailwind CSS',
                Backend: 'Node.js · Express · REST APIs · Socket.IO',
                'Data & AI': 'MongoDB · SQL · Gemini · MediaPipe',
                Tools: 'Git · Postman · Vercel · Vitest · GitHub Actions',
              }).map(([k, v]) => (
                <div key={k}>
                  <strong>{k}</strong>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section reveal">
          <p className="eyebrow">03 / EXPERIENCE &amp; EDUCATION</p>
          <h2>Always learning.</h2>
          <div className="timeline">
            <article>
              <span>DEC 2025 · 1 MONTH</span>
              <div>
                <h3>Deutsche Bank</h3>
                <p>Technology Intern</p>
                <p className="muted">
                  Exposure to REST APIs, Postman, Git workflows, SQL, API security, CI/CD and
                  technical documentation.
                </p>
              </div>
            </article>
            <article>
              <span>2024 — 2028</span>
              <div>
                <h3>Symbiosis Institute of Technology</h3>
                <p>B.Tech · Robotics &amp; Automation</p>
              </div>
            </article>
            <article>
              <span>CERTIFICATION · DEC 2026</span>
              <div>
                <h3>micro1 Certified</h3>
                <p>Issued by micro1</p>
                <p className="muted">Outstanding Performance in micro1's AI Interview</p>
              </div>
            </article>
            <article>
              <span>CERTIFICATION</span>
              <div>
                <h3>Apna College</h3>
                <p>Delta — Full Stack Web Development</p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact reveal">
          <p className="eyebrow">04 / CONTACT</p>
          <h2>
            Let's build
            <br />
            <em>something together.</em>
          </h2>
          <p>Open to internships, collaborations and interesting conversations.</p>
          <a className="primary icon-link" href={'mailto:' + email}>
            Get in touch <ArrowUpRight size={16} strokeWidth={2} />
          </a>
          <button
            type="button"
            className="secondary icon-link"
            aria-live="polite"
            onClick={handleCopyEmail}
          >
            {copied ? (
              <>
                Email copied <CheckIcon size={15} strokeWidth={2} />
              </>
            ) : (
              'Copy email'
            )}
          </button>
          <div className="contact-links">
            <a href="tel:+917499135082">+91 7499135082</a>
            <a className="icon-link" href={'mailto:' + email}>
              {email} <ArrowUpRight size={15} />
            </a>
            <a className="icon-link" href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={15} />
            </a>
            <a className="icon-link" href={github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Aniket Atole</span>
        <div>
          <a className="icon-link" href="#top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
