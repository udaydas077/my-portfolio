import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronUp,
  Code2,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Palette,
  Send,
  Sparkles,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';

const profile = {
  name: 'Uday',
  role: 'React Developer & Creative Technologist',
  email: 'hello@uday.dev',
  location: 'India',
  intro:
    'I build fast, polished web experiences with clean React architecture, smooth motion, and interfaces that feel great on every screen.',
};

const navItems = ['Work', 'Skills', 'Experience', 'Contact'];

const stats = [
  ['18+', 'Projects shipped'],
  ['3+', 'Years learning & building'],
  ['10k+', 'Lines made cleaner'],
];

const projects = [
  {
    title: 'Pulse CRM',
    type: 'Web App',
    tags: ['React', 'Dashboard', 'UI'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    description:
      'A responsive analytics workspace with live cards, pipeline boards, and dense admin flows.',
  },
  {
    title: 'Nova Studio',
    type: 'Brand Site',
    tags: ['Design', 'Motion', 'Landing'],
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    description:
      'A sleek portfolio system for a creative studio with punchy visuals and conversion-ready sections.',
  },
  {
    title: 'FitFlow',
    type: 'Mobile First',
    tags: ['React', 'Health', 'UX'],
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
    description:
      'A mobile-first habit tracker with goal streaks, weekly summaries, and gentle progress feedback.',
  },
];

const skills = [
  ['React', 'Component systems, hooks, state, routing'],
  ['JavaScript', 'Modern ES modules, async flows, browser APIs'],
  ['UI Engineering', 'Responsive layouts, accessible controls, motion'],
  ['Performance', 'Bundle care, asset strategy, render hygiene'],
  ['Design Sense', 'Typography, spacing, visual hierarchy'],
  ['Tooling', 'Vite, npm, Git workflows, deployment basics'],
];

const timeline = [
  {
    year: '2026',
    title: 'Portfolio System',
    text: 'Designed and built a polished personal website with project showcases and contact workflows.',
  },
  {
    year: '2025',
    title: 'Frontend Projects',
    text: 'Built React dashboards, landing pages, and interactive components focused on real usability.',
  },
  {
    year: '2024',
    title: 'Foundation',
    text: 'Strengthened JavaScript, CSS, responsive design, and the habits of clean frontend development.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [filter, setFilter] = useState('All');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const [copied, setCopied] = useState(false);

  const filters = useMemo(
    () => ['All', ...new Set(projects.flatMap((project) => project.tags))],
    []
  );

  const visibleProjects = projects.filter(
    (project) => filter === 'All' || project.tags.includes(filter)
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormStatus('Please fill in every field before sending.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setFormStatus('Please enter a valid email address.');
      return;
    }

    setFormStatus("Message ready. Your email app will open in a moment.");
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className={`app ${theme}`}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Go to home">
          <span>U</span>
          <strong>{profile.name}</strong>
        </a>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            title="Menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={16} />
            Available for freelance and frontend roles
          </div>
          <h1>{profile.role}</h1>
          <p>{profile.intro}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">
              View work <ArrowRight size={18} />
            </a>
            <button className="ghost-button" type="button" onClick={copyEmail}>
              <Mail size={18} />
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </div>

        <div className="hero-visual" aria-label="Portfolio visual preview">
          <img
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=80"
            alt="Abstract modern architecture with sharp colorful geometry"
          />
          <div className="floating-panel panel-top">
            <Code2 size={20} />
            <span>React + polished UI</span>
          </div>
          <div className="floating-panel panel-bottom">
            <Zap size={20} />
            <span>Fast, responsive, clean</span>
          </div>
        </div>

        <div className="stats-strip">
          {stats.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading">
          <span>Selected Work</span>
          <h2>Projects with sharp interfaces and real interaction.</h2>
        </div>

        <div className="filter-row" aria-label="Project filters">
          {filters.map((tag) => (
            <button
              key={tag}
              className={filter === tag ? 'filter active' : 'filter'}
              type="button"
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <img src={project.image} alt={`${project.title} preview`} />
              <div className="project-content">
                <div>
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project-footer">
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <small key={tag}>{tag}</small>
                    ))}
                  </div>
                  <a href="#contact" aria-label={`Discuss ${project.title}`}>
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-section" id="skills">
        <div className="section-heading">
          <span>Skill Stack</span>
          <h2>Frontend craft with a designer’s eye.</h2>
        </div>
        <div className="skill-grid">
          {skills.map(([name, text], index) => (
            <article className="skill-item" key={name}>
              {index % 3 === 0 && <Layers3 size={22} />}
              {index % 3 === 1 && <Palette size={22} />}
              {index % 3 === 2 && <BriefcaseBusiness size={22} />}
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-heading">
          <span>Experience</span>
          <h2>A focused path from fundamentals to full interfaces.</h2>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-item" key={item.title}>
              <time>{item.year}</time>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-copy">
          <div className="section-heading">
            <span>Contact</span>
            <h2>Have an idea? Let’s make it feel effortless.</h2>
          </div>
          <p>
            Send a quick note and the form will prepare an email for you. Replace the
            portfolio details with your real projects whenever you are ready.
          </p>
          <div className="socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="you@example.com"
              type="email"
            />
          </label>
          <label>
            Message
            <textarea
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              placeholder="Tell me about the project"
              rows="5"
            />
          </label>
          <button className="primary-button" type="submit">
            <Send size={18} />
            Send message
          </button>
          {formStatus && (
            <p className="form-status">
              <CheckCircle2 size={17} />
              {formStatus}
            </p>
          )}
        </form>
      </section>

      <footer>
        <span>{profile.name} • {profile.location}</span>
        <a href="#top" aria-label="Back to top">
          <ChevronUp size={20} />
        </a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
