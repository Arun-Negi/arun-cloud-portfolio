import { useEffect, useRef, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import {
  ArrowUpRight, Cloud, Code2, GitBranch, Mail, MapPin, FileText, Linkedin, Github,
  ShieldCheck, Workflow, Server, GraduationCap, BadgeCheck, Menu, X, Sun, Moon, Check
} from 'lucide-react';

/* ---------- Content (unchanged from the resume-based original) ---------- */

const navItems = [
  ['Impact', '#impact'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Credentials', '#credentials'],
];

const stats = [
  { value: 1.5, decimals: 1, prefix: '$', suffix: 'M', label: 'Project savings', text: 'Contributed to the CloudX-to-KCloud migration.', size: 'lg' },
  { value: 136, prefix: '$', suffix: 'K', label: 'Cloud optimization', text: 'Independently delivered cost savings.', size: 'lg' },
  { value: 600, suffix: '+', label: 'Subscriptions', text: 'Azure Automation runbooks for IaaS and RBAC.', size: 'lg' },
  { value: 98, suffix: '%', label: 'Operational efficiency', text: 'Improved by automating Azure workflows with Python and PowerShell.', size: 'md' },
  { value: 40, suffix: '%', label: 'Manual tasks reduced', text: 'Event-driven Azure Functions using Python and Azure REST API.', size: 'md' },
];

const marquee = [
  'Azure', 'Terraform', 'GitHub Actions', 'Python', 'PowerShell', 'Jenkins', 'Azure Functions',
  'Azure Policy', 'RBAC', 'Key Vault', 'Service Bus', 'Event Hubs', 'Azure Migrate', 'ARM templates',
];

const skills = [
  { title: 'Azure infrastructure & security', icon: Cloud, items: ['Networking', 'Key Vault', 'Managed Identities', 'RBAC', 'Azure Policy', 'Storage', 'IaaS / PaaS', 'Azure Migrate'] },
  { title: 'Infrastructure & DevOps', icon: GitBranch, items: ['Terraform', 'ARM templates', 'Jenkins', 'GitHub Actions', 'CI/CD', 'Git', 'Bitbucket'] },
  { title: 'Automation & development', icon: Code2, items: ['Python', 'PowerShell', 'JSON', 'Azure REST API', 'Azure Automation', 'BDD'] },
  { title: 'Integration & compute', icon: Server, items: ['Service Bus', 'Event Hubs', 'Azure Functions', 'Linux', 'Windows', 'Limited AWS exposure'] },
];

const experience = [
  {
    company: 'Kenvue', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Kenvue_logo.svg', logoAlt: 'Kenvue logo', url: 'https://www.kenvue.com/',
    role: 'Senior Engineer — Cloud & Infrastructure', dates: 'Sep 2024 — Present', location: 'Bengaluru, Karnataka, India', current: true,
    points: [
      'Contributed to the CloudX-to-KCloud migration, which delivered USD 1.5 million in project savings.',
      'Independently delivered cloud optimization that generated USD 136,000 in savings.',
      'Led application migrations from VMware Cloud and AWS to Azure, plus legacy-to-modern Azure transitions; used Azure Migrate for server discovery, replication and lift-and-shift deployments.',
      'Resolved networking issues during migration and application reconfiguration, adapting connectivity to differences between legacy and new network architectures.',
      'Developed reusable Terraform modules and cloud automations for whitelisted services, automating service enablement and infrastructure provisioning within restricted environments.',
      'Migrated code from Bitbucket to GitHub; coordinated architecture reviews, migration planning and progress updates with application owners and cross-functional teams.'
    ]
  },
  {
    company: 'Insight', logo: 'https://companieslogo.com/img/orig/NSIT_BIG-c5941e6f.svg', logoAlt: 'Insight Enterprises logo', url: 'https://www.insight.com/',
    role: 'Cloud Engineer II', dates: 'Sep 2021 — Aug 2024', location: 'Noida, Uttar Pradesh, India · Key project: Johnson & Johnson', current: false,
    points: [
      'Automated Azure workflows with Python and PowerShell, improving operational efficiency by 98% while reducing manual provisioning effort and errors.',
      'Built event-driven Azure Functions using Python and Azure REST API, reducing manual tasks by 40% and improving overall operational efficiency by 25%.',
      'Developed Azure Automation runbooks for IaaS and RBAC across 600+ subscriptions; engineered cost-management solutions across multiple Azure services.',
      'Implemented Jenkins CI/CD pipelines and Python BDD tests for service whitelisting; designed Azure policies and service architectures to support governance and GxP compliance.',
      'Delivered proofs of concept for Azure Data Share, Functions and Storage; maintained technical documentation and mentored team members on Azure policies and best practices.'
    ]
  }
];

const projects = [
  {
    kicker: '01 / Infrastructure', icon: Cloud,
    title: 'Azure Terraform Infrastructure Platform',
    summary: 'A guardrail-first Azure infrastructure platform that validates requests early and standardizes how teams provision compliant resources.',
    tags: ['Azure', 'Terraform', 'GitHub Actions', 'Policy & validation'],
    ideaLabel: 'The engineering idea',
    idea: 'Make the safe path the easy path: catch invalid configuration before Terraform reaches apply, rather than discovering avoidable errors at the end of a deployment.',
    points: [
      { icon: ShieldCheck, title: 'Governance guardrails', text: 'reusable modules designed to apply organizational standards, with Azure Policy as a complementary compliance layer.' },
      { icon: Code2, title: 'Shift-left validation', text: 'readable JSON inputs, service-specific schemas, naming rules and resource constraints catch mistakes early.' },
      { icon: Workflow, title: 'Controlled delivery', text: 'automated formatting, validation and plan/review workflows help teams inspect changes before approved deployment.' },
    ],
    goal: 'Fewer late-stage failures, clearer feedback, consistent infrastructure',
    pipelineLabel: 'Request flow',
    pipeline: ['JSON request', 'Schema & naming checks', 'Format · validate · plan', 'Review & approve', 'Deploy'],
    links: [{ label: 'View source code', href: 'https://github.com/Arun-Negi/azure-terraform-infrastructure-platform' }],
  },
  {
    kicker: '02 / Self-service portal', icon: Workflow,
    title: 'Terraform Infrastructure Portal',
    summary: 'A self-service interface for creating clearer Azure infrastructure requests without asking every user to hand-author complex Terraform inputs.',
    tags: ['Next.js', 'TypeScript', 'Terraform', 'Vercel'],
    ideaLabel: 'The developer experience',
    idea: 'Make infrastructure requests approachable through a guided UI while keeping changes reviewable and deployment separate from the request itself.',
    points: [
      { icon: Code2, title: 'Guided inputs', text: 'dynamic forms and readable JSON help users express the resources they need.' },
      { icon: ShieldCheck, title: 'Validation first', text: "surface configuration issues early and align requests with the platform's service schemas and naming standards." },
      { icon: GitBranch, title: 'Review before change', text: 'GitHub-based change management and approvals support a deliberate infrastructure workflow.' },
    ],
    goal: 'A simpler request flow without bypassing governance',
    pipelineLabel: 'Request flow',
    pipeline: ['Guided form', 'Validation', 'GitHub change request', 'Approval', 'Deployment'],
    links: [
      { label: 'Live demo', href: 'https://terraform-infrastructure-portal.vercel.app' },
      { label: 'View source code', href: 'https://github.com/Arun-Negi/azure-terraform-infrastructure-portal' },
    ],
  },
];

const certifications = [
  ['Microsoft', 'DevOps Engineer Expert (AZ-400)', 'Jun 2022', 'https://www.credly.com/badges/401859a5-ae37-49c1-98d7-4c178d0a4c64/public_url'],
  ['Microsoft', 'Azure Developer Associate (AZ-204)', 'Mar 2021', 'https://www.credly.com/badges/defb9e64-da34-4571-b598-17a83e33c30b/public_url'],
  ['Microsoft', 'Azure AI Fundamentals (AI-900)', 'May 2021', 'https://www.credly.com/badges/20f01493-b8b3-423d-a8db-32f4aeb777c1/public_url'],
  ['Microsoft', 'Azure Data Fundamentals (DP-900)', '', 'https://www.credly.com/badges/4d204e8b-f4e7-48f7-b140-1a6175e09047/public_url'],
  ['KodeKloud', 'Kubernetes for the Absolute Beginners', 'Sep 2024', 'https://drive.google.com/file/d/1I4fsPmLCRbHQSKOZrXOsT0miBjGrvQW2/view?usp=share_link'],
];

/* ---------- Small building blocks ---------- */

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--d': `${delay}ms` }}>{children}</div>;
}

function CountUp({ value, decimals = 0, prefix = '', suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { setShown(value); return; }
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        setShown(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, duration]);
  return <span ref={ref}>{prefix}{shown.toFixed(decimals)}{suffix}</span>;
}

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </div>
  );
}

function ExperienceCard({ job }) {
  const [expanded, setExpanded] = useState(true);
  const [logoFailed, setLogoFailed] = useState(false);
  return (
    <Reveal className="job">
      <span className="job-node" aria-hidden="true" />
      <article className="job-card spot">
        <header className="job-head">
          <a className="company-tile" href={job.url} target="_blank" rel="noreferrer" aria-label={`Visit ${job.company} website`}>
            {logoFailed
              ? <span aria-hidden="true">{job.company}</span>
              : <img src={job.logo} alt={job.logoAlt} loading="lazy" onError={() => setLogoFailed(true)} />}
          </a>
          <div className="job-title">
            <h3>{job.role}</h3>
            <p>{job.company} · {job.location}</p>
          </div>
          <div className="job-dates">
            {job.current && <span className="current-tag"><span className="status-dot" /> Current</span>}
            <span>{job.dates}</span>
          </div>
        </header>
        <div className="job-toolbar">
          <span className="mono-label">Key contributions</span>
          <button type="button" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>
            {expanded ? 'Hide details' : 'Show details'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
        </div>
        {expanded && <ul className="achievement-list">{job.points.map(point => <li key={point}>{point}</li>)}</ul>}
      </article>
    </Reveal>
  );
}

function ProjectCard({ project }) {
  const Icon = project.icon;
  return (
    <Reveal>
      <article className="project-card spot">
        <div className="project-body">
          <div className="project-top">
            <span className="project-icon"><Icon size={22} /></span>
            <span className="mono-label">{project.kicker}</span>
          </div>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>

          <div className="project-idea">
            <span className="mono-label accent">{project.ideaLabel}</span>
            <p>{project.idea}</p>
          </div>
          <ul className="project-points">
            {project.points.map(({ icon: PointIcon, title, text }) => (
              <li key={title}><PointIcon size={16} /><span><b>{title}</b> — {text}</span></li>
            ))}
          </ul>

          <div className="project-links">
            {project.links.map(link => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={15} /></a>
            ))}
          </div>
        </div>

        <aside className="project-aside" aria-label={`${project.title} request flow`}>
          <span className="mono-label">{project.pipelineLabel}</span>
          <ol className="pipeline">
            {project.pipeline.map((step, i) => (
              <li key={step}>
                <span className="pipe-node">{i === project.pipeline.length - 1 ? <Check size={15} strokeWidth={2.6} /> : i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="project-goal"><span className="mono-label accent">Goal</span><p>{project.goal}</p></div>
        </aside>
      </article>
    </Reveal>
  );
}

/* ---------- Page ---------- */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });

  // Theme
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#06090f' : '#f6f8fc');
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }, [theme]);

  // Header state + active section
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = ['home', 'impact', 'experience', 'projects', 'skills', 'credentials', 'contact']
      .map(id => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Cursor spotlight on cards
  useEffect(() => {
    const onMove = event => {
      const el = event.target.closest?.('.spot');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = event => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <a className="wordmark" href="#home" aria-label="Arun Negi home" onClick={closeMenu}>
        <span className="wordmark-mark">A</span>
        <span>Arun Negi<span className="wordmark-dot">.</span></span>
      </a>
      <nav className="main-nav" id="primary-navigation" aria-label="Main navigation">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} className={active === href.slice(1) ? 'is-active' : ''} onClick={closeMenu}>{label}</a>
        ))}
        <a className="mobile-contact-link" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={15} /></a>
      </nav>
      <div className="header-actions">
        <button className="icon-button" type="button" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Light theme' : 'Dark theme'}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <a className="header-cta" href="#contact">Let’s connect <ArrowUpRight size={15} /></a>
        <button className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation">
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>

    <main>
      {/* HERO */}
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="chip"><span className="status-dot" /> Cloud &amp; Infrastructure Engineer</div>
          <h1>Building reliable cloud systems.<br /><span className="grad">Making infrastructure work smarter.</span></h1>
          <p className="hero-lede">I’m Arun — a Senior Engineer focused on Azure infrastructure, automation, migrations and cloud cost optimization.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <FileText size={16} /></a>
            <a className="button button-ghost" href="https://github.com/Arun-Negi" target="_blank" rel="noreferrer"><Github size={16} /> Explore GitHub <ArrowUpRight size={15} /></a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} /> Bengaluru, India</span>
            <span><ShieldCheck size={15} /> Azure · Terraform · Automation</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="terminal" aria-hidden="true">
            <div className="terminal-bar"><span /><span /><span /><b>arun@azure: ~</b></div>
            <div className="terminal-body">
              <p className="t-line" style={{ '--i': 0 }}><span className="t-prompt">~/arun $</span> whoami</p>
              <p className="t-line t-out" style={{ '--i': 1 }}>senior engineer · cloud &amp; infrastructure</p>
              <p className="t-line" style={{ '--i': 2 }}><span className="t-prompt">~/arun $</span> cat focus.txt</p>
              <p className="t-line t-out" style={{ '--i': 3 }}>azure · terraform · automation · migrations</p>
              <p className="t-line" style={{ '--i': 4 }}><span className="t-prompt">~/arun $</span> ./impact --summary</p>
              <p className="t-line t-ok" style={{ '--i': 5 }}><span>✓ project savings</span><b>USD 1.5M</b></p>
              <p className="t-line t-ok" style={{ '--i': 6 }}><span>✓ cloud optimization</span><b>USD 136K</b></p>
              <p className="t-line t-ok" style={{ '--i': 7 }}><span>✓ subscriptions automated</span><b>600+</b></p>
              <p className="t-line" style={{ '--i': 8 }}><span className="t-prompt">~/arun $</span> <span className="t-cursor" /></p>
            </div>
          </div>
          <div className="float-badge badge-a"><Workflow size={18} /><span><b>Automation</b><small>Repeatable workflows</small></span></div>
          <div className="float-badge badge-b"><ShieldCheck size={18} /><span><b>Governance</b><small>Secure by design</small></span></div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, i) => <span key={`${item}-${i}`}>{item}</span>)}
        </div>
      </div>

      {/* IMPACT */}
      <section className="section wrap" id="impact">
        <Reveal><SectionHeading eyebrow="At a glance" title="Engineering outcomes, not just infrastructure." note="Practical cloud engineering with a focus on efficiency, governance and measurable impact." /></Reveal>
        <div className="bento">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} className={`stat stat-${stat.size}`} delay={i * 80}>
              <div className="stat-card spot">
                <span className="stat-value grad"><CountUp value={stat.value} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} /></span>
                <span className="stat-label">{stat.label}</span>
                <p>{stat.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="footnote">Figures reflect contributions and achievements described in my resume.</p>
      </section>

      {/* EXPERIENCE */}
      <section className="section wrap" id="experience">
        <Reveal><SectionHeading eyebrow="Career journey" title="Experience" note="Cloud engineering across enterprise environments, from automation and governance to large-scale migration." /></Reveal>
        <div className="timeline">
          {experience.map(job => <ExperienceCard key={job.company} job={job} />)}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section section-tinted" id="projects">
        <div className="wrap">
          <Reveal><SectionHeading eyebrow="Selected work" title="Featured projects" note="Practical projects focused on repeatable Azure infrastructure, policy-driven provisioning and a simpler developer experience." /></Reveal>
          <div className="projects-list">
            {projects.map(project => <ProjectCard key={project.title} project={project} />)}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section wrap" id="skills">
        <Reveal><SectionHeading eyebrow="Toolkit" title="Technical skills" note="Tools and platforms used across infrastructure, automation, delivery and cloud operations." /></Reveal>
        <div className="skills-grid">
          {skills.map(({ title, icon: Icon, items }, i) => (
            <Reveal key={title} delay={i * 70}>
              <article className="skill-card spot">
                <div className="skill-head"><span className="icon-tile"><Icon size={20} /></span><span className="mono-label">0{i + 1}</span></div>
                <h3>{title}</h3>
                <div className="tag-row">{items.map(item => <span key={item}>{item}</span>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="section wrap" id="credentials">
        <Reveal><SectionHeading eyebrow="Continuous learning" title="Certifications & education" note="Cloud, DevOps and foundational data/AI learning." /></Reveal>
        <div className="credentials-layout">
          <div className="cert-list">
            {certifications.map(([issuer, title, date, url], i) => (
              <Reveal key={title} delay={i * 50}>
                <a className="cert-row" href={url} target="_blank" rel="noreferrer" aria-label={`Open ${issuer} certification: ${title}`}>
                  <span className="icon-tile"><BadgeCheck size={19} /></span>
                  <div className="cert-copy"><span className="mono-label">{issuer}</span><h3>{title}</h3></div>
                  {date && <span className="cert-date">{date}</span>}
                  <ArrowUpRight className="cert-arrow" size={17} />
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <aside className="education-card spot">
              <span className="icon-tile"><GraduationCap size={22} /></span>
              <span className="mono-label">Education</span>
              <h3>B.Tech (Hons.), Computer Science — Cloud Computing</h3>
              <p>Graphic Era Hill University</p>
              <span className="education-location">Dehradun, Uttarakhand, India</span>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section className="wrap contact-wrap" id="contact">
        <Reveal>
          <div className="contact-card">
            <div className="contact-copy">
              <span className="eyebrow">Get in touch</span>
              <h2>Let’s build something <span className="grad">reliable together.</span></h2>
              <p>For cloud infrastructure, automation and engineering conversations, feel free to connect.</p>
              <a className="button button-primary" href="mailto:heyarunnegi@gmail.com">Say hello <Mail size={16} /></a>
            </div>
            <div className="contact-links">
              <a href="mailto:heyarunnegi@gmail.com"><span className="icon-tile"><Mail size={20} /></span><span><small>Email</small><b>heyarunnegi@gmail.com</b></span><ArrowUpRight size={17} /></a>
              <a href="https://linkedin.com/in/aroonnegi" target="_blank" rel="noreferrer"><span className="icon-tile"><Linkedin size={20} /></span><span><small>LinkedIn</small><b>linkedin.com/in/aroonnegi</b></span><ArrowUpRight size={17} /></a>
              <a href="https://github.com/Arun-Negi" target="_blank" rel="noreferrer"><span className="icon-tile"><Github size={20} /></span><span><small>GitHub</small><b>github.com/Arun-Negi</b></span><ArrowUpRight size={17} /></a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>

    <footer className="site-footer">
      <div className="wrap footer-inner">
        <a className="wordmark" href="#home"><span className="wordmark-mark">A</span><span>Arun Negi<span className="wordmark-dot">.</span></span></a>
        <span>Cloud infrastructure · Automation · Continuous improvement</span>
        <a href="#home" className="back-top">Back to top ↑</a>
      </div>
    </footer>
    <Analytics />
  </>;
}
