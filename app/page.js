'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Twitter,
  Sparkles, MapPin, Calendar, Briefcase, TrendingUp, Zap, Circle,
  ExternalLink, GraduationCap, Award, Layers, Rocket, LineChart, BarChart3, Cpu, Wrench, Workflow, Brain, FileText
} from 'lucide-react';

import profile from '@/data/profile.json';
import experience from '@/data/experience.json';
import projects from '@/data/projects.json';
import skills from '@/data/skills.json';

// ---------------- NAV ----------------
const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function Navbar() {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_ITEMS.map(i => document.getElementById(i.id)).filter(Boolean);
      const y = window.scrollY + 160;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= y) { setActive(sections[i].id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 sm:pt-6 px-4"
    >
      <nav className={`flex items-center gap-0.5 sm:gap-1 px-2 py-2 rounded-full transition-all duration-500 ${scrolled ? 'glass-strong shadow-2xl shadow-black/50' : 'glass'}`}>
        <button onClick={() => handleNav('hero')} className="flex items-center gap-2 pl-3 pr-2 text-sm font-medium" aria-label="Home">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4D5A] opacity-60"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF4D5A]"></span>
          </span>
          <span className="hidden sm:inline text-white/90">JK</span>
        </button>
        <div className="h-5 w-px bg-white/10 mx-1" />
        {NAV_ITEMS.map((item) => (
          <button key={item.id} onClick={() => handleNav(item.id)}
            className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-sm transition-colors ${active === item.id ? 'text-white' : 'text-white/60 hover:text-white/90'}`}>
            {active === item.id && (
              <motion.span layoutId="nav-pill" className="absolute inset-0 bg-white/10 rounded-full"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        ))}
        <a href={profile.resumeUrl} download className="ml-1 hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white text-black hover:bg-white/90 transition">
          Resume <Download className="w-3.5 h-3.5" />
        </a>
      </nav>
    </motion.header>
  );
}

// ---------------- HERO ----------------
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0 radial-red pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="asteroid-field opacity-70" />
      <div className="space-wave opacity-90" />
      <motion.div style={{ y }} className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,77,90,0.25),transparent_60%)] blur-3xl" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full glass text-xs sm:text-sm text-white/80">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          {profile.availability}
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
          className="text-[clamp(2.5rem,8vw,5.5rem)] font-bold tracking-[-0.04em] leading-[0.95]">
          <span className="text-gradient">Hi, I&apos;m </span>
          <span className="text-gradient-red">{profile.name}</span>
        </motion.h1>

        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: [0.19, 1, 0.22, 1] }}
          className="mt-4 text-[clamp(1.75rem,5vw,3.5rem)] font-bold tracking-[-0.03em] text-white/95">
          {profile.title}
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-white/60 leading-relaxed">
          {profile.tagline}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-white font-medium transition-all glow-red">
            View Projects <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
          className="mt-8 flex flex-col items-center gap-1.5 text-white/40 text-[10px] sm:text-xs font-medium tracking-[0.24em] uppercase">
          <span>Scroll to explore</span>
          <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-6 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ---------------- SECTION HEADING ----------------
function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
      className={`max-w-3xl mb-14 sm:mb-20 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-white/60 mb-5">
        <Sparkles className="w-3 h-3 text-[#FF4D5A]" />{eyebrow}
      </div>
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] text-gradient leading-[1.05]">{title}</h2>
      {subtitle && <p className="mt-4 text-base sm:text-lg text-white/50 max-w-2xl leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}

// ---------------- ABOUT ----------------
function About() {
  const pillars = [
    { icon: LineChart, label: 'Growth Analytics', desc: 'Funnels, cohorts, retention, LTV/CAC — always tied to a decision.' },
    { icon: Rocket, label: 'Product Thinking', desc: 'From discovery & PRDs to KPIs & rollout plans that actually ship.' },
    { icon: BarChart3, label: 'Data-Driven Decisions', desc: 'SQL + Python + Power BI as one honest source of truth.' },
    { icon: Brain, label: 'AI-Native', desc: 'ChatGPT, Claude, Gemini used daily for research, PRDs & prototyping.' },
  ];
  return (
    <section id="about" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="About" title="A growth-minded product builder."
          subtitle="Engineer by degree, product & growth by obsession. I love turning messy operational data into crisp decisions — and I ship." />

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }} className="lg:col-span-3 glass rounded-3xl p-8 sm:p-10">
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed">{profile.summary}</p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Location</div>
                <div className="flex items-center gap-2 text-white/85"><MapPin className="w-4 h-4 text-[#FF4D5A]" />{profile.location}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Contact</div>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-white/85 hover:text-white"><Mail className="w-4 h-4 text-[#FF4D5A]" /><span className="truncate">{profile.email}</span></a>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 mb-4"><GraduationCap className="w-4 h-4" />Education</div>
              {profile.education.map((e, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <div className="text-white font-semibold">{e.institution}</div>
                    <div className="text-sm text-white/60 mt-0.5">{e.degree}</div>
                    <div className="text-xs text-white/40 mt-1">{e.location}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm text-white/80">{e.duration}</div>
                    <div className="text-xs text-[#FF4D5A] mt-1 font-medium">CGPA {e.gpa}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((p, i) => (
              <motion.div key={p.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass rounded-2xl p-5 hover:bg-white/[0.04] hover:border-white/15 transition group">
                <div className="inline-flex p-2.5 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20 mb-3 group-hover:scale-110 transition-transform">
                  <p.icon className="w-4 h-4 text-[#FF4D5A]" />
                </div>
                <div className="text-white font-semibold text-sm">{p.label}</div>
                <div className="text-xs text-white/50 mt-1 leading-relaxed">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications strip */}
        {profile.certifications?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="mt-8 glass rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 mb-4"><Award className="w-4 h-4" />Certifications & Recognition</div>
            <div className="grid md:grid-cols-2 gap-3">
              {[...profile.certifications, ...(profile.achievements || [])].map((c, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-white/70">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF4D5A] shrink-0" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ---------------- EXPERIENCE ----------------
function ExperienceTimeline() {
  const internships = experience.filter((exp) =>
    exp.company.toLowerCase().includes('schneider') || exp.company.toLowerCase().includes('larsen')
  );
  const leadership = experience.filter((exp) => !(
    exp.company.toLowerCase().includes('schneider') || exp.company.toLowerCase().includes('larsen')
  ));

  return (
    <section id="experience" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Internships" title="Where I've built & led."
          subtitle="Internships and leadership roles that shaped how I think about products, growth, and teams." />

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Internships</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {internships.map((exp, i) => (
              <motion.article key={exp.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.19, 1, 0.22, 1] }}
                className="group glass rounded-2xl p-6 sm:p-7 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-white/50 mb-1 flex-wrap">
                      <Calendar className="w-3 h-3" />{exp.duration}
                      {exp.location && (<><span className="text-white/20">•</span><MapPin className="w-3 h-3" />{exp.location}</>)}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{exp.role}</h3>
                    <p className="text-sm text-[#FF4D5A] mt-0.5 font-medium">{exp.company}</p>
                  </div>
                  <Briefcase className="w-5 h-5 text-white/20 shrink-0 group-hover:text-[#FF4D5A] transition" />
                </div>
                {exp.image ? (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-black/10">
                    <div className="w-full">
                      <img
                        src={exp.image}
                        alt={exp.imageAlt || `${exp.company} preview`}
                        className="w-full object-contain object-center"
                      />
                    </div>
                  </div>
                ) : null}
                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-white/65 leading-relaxed">
                      <Circle className="w-1.5 h-1.5 mt-2 shrink-0 fill-[#FF4D5A] text-[#FF4D5A]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
                {exp.certificateUrl && (
                  <a href={exp.certificateUrl} target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#FF4D5A] hover:text-[#ff6b76] transition">
                    <ExternalLink className="w-4 h-4" /> View certificate
                  </a>
                )}
                {exp.metrics?.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-white/5 grid grid-cols-3 gap-3">
                    {exp.metrics.map((m, idx) => (
                      <div key={idx}>
                        <div className="text-base sm:text-lg font-bold text-white tracking-tight">{m.value}</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}
                {exp.tech?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/5 text-white/60">{t}</span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------- PROJECT CARD ----------------
function ProjectCard({ project, i }) {
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.19, 1, 0.22, 1] }}
      className="group relative rounded-3xl overflow-hidden glass hover:border-white/15 transition-all duration-500">
      <div className={`absolute inset-x-0 top-0 h-64 bg-gradient-to-b ${project.accent} opacity-60 blur-2xl pointer-events-none`} />
      <div className="relative p-7 sm:p-9">
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-7 bg-[#0c0c0c] border border-white/5">
          <div className="absolute inset-0 grid-pattern opacity-60" />
          <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-70`} />
          {project.previewImage ? (
            <div className={`absolute inset-0 ${project.slug === 'growth-metrics-dashboard' ? 'bg-[#050505]' : 'bg-black/20'}`}>
              <div className={`absolute inset-0 ${project.slug === 'fodse-community-platform' ? 'bg-white' : 'bg-transparent'}`} />
              <img
                src={project.previewImage}
                alt={project.previewAlt || `${project.title} preview`}
                className="relative z-10 block h-full w-full object-cover object-center"
              />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="text-center">
                <div className="inline-flex p-4 rounded-2xl glass-strong mb-4 group-hover:scale-110 transition-transform duration-500">
                  <TrendingUp className="w-8 h-8 text-[#FF4D5A]" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white/95 line-clamp-2">{project.title}</div>
              </div>
            </div>
          )}
          <div className="absolute top-3 left-3 z-20 flex gap-2">
            {project.metrics.slice(0, 1).map((m) => (
              <div key={m.label} className="px-2.5 py-1 rounded-full glass-strong text-[11px] font-medium text-white">
                <span className="text-[#FF4D5A]">{m.value}</span> <span className="text-white/50">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs text-[#FF4D5A] font-medium uppercase tracking-wider mb-2">{project.subtitle}</p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{project.title}</h3>
          </div>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">{project.description}</p>
          <div className="grid gap-3 pt-2">
            {[{ label: 'Problem', value: project.problem }, { label: 'Solution', value: project.solution }, { label: 'Outcome', value: project.outcome }].map((row) => (
              <div key={row.label} className="flex gap-3 text-sm">
                <div className="shrink-0 w-20 text-[11px] uppercase tracking-wider text-white/40 pt-1">{row.label}</div>
                <div className="text-white/70 leading-relaxed">{row.value}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="text-lg sm:text-xl font-bold text-white tracking-tight">{m.value}</div>
                <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tech.map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/5 text-white/60">{t}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-4">
            {project.links.github && project.links.github !== '#' && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass hover:bg-white/10 text-xs text-white/80 transition">
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            )}
            <a href={project.links.caseStudy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-black hover:bg-white/90 text-xs font-medium transition">
              Case Study <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {project.links.pdf && (
              <a href={project.links.pdf} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass hover:bg-white/10 text-xs text-white/80 transition">
                <FileText className="w-3.5 h-3.5 text-[#FF4D5A]" /> View PDF
              </a>
            )}
            {project.links.demo && project.links.demo !== '#' && !project.links.demo.endsWith('.pdf') && (
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass hover:bg-white/10 text-xs text-white/80 transition">
                <ExternalLink className="w-3.5 h-3.5" /> Live
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ---------------- FLAGSHIP PROJECT CARD (HIGHWAYS'26) ----------------
function FlagshipProjectCard({ project }) {
  return (
    <motion.article initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="group relative col-span-full rounded-3xl overflow-hidden border border-[#FF4D5A]/30 hover:border-[#FF4D5A]/60 transition-all duration-500"
      style={{ background: 'rgba(23,23,23,0.5)', backdropFilter: 'blur(20px)' }}>
      {/* Glow layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D5A]/15 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-[radial-gradient(circle,rgba(255,77,90,0.2),transparent_70%)] blur-3xl pointer-events-none" />

      <div className="relative grid md:grid-cols-2 gap-0">
        {/* Left: Image */}
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D5A]/40 to-red-950/30 opacity-70" />
          {project.previewImage && (
            <img
              src={project.previewImage}
              alt={project.previewAlt || project.title}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#111111]/80 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent md:hidden" />

          {/* Flagship badge on image */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white"
              style={{ background: 'rgba(255,77,90,0.9)', boxShadow: '0 0 20px rgba(255,77,90,0.5)' }}>
              <Sparkles className="w-3 h-3" /> Flagship PM Case Study
            </span>
          </div>

          {/* Metric overlay on image */}
          <div className="absolute bottom-4 left-4 z-20 flex flex-wrap gap-2">
            {project.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="px-2.5 py-1 rounded-full text-[11px] font-semibold text-white"
                style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <span className="text-[#FF4D5A]">{m.value}</span> <span className="text-white/60">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Content */}
        <div className="p-7 sm:p-9 flex flex-col justify-center">
          <p className="text-xs text-[#FF4D5A] font-semibold uppercase tracking-widest mb-3">{project.subtitle}</p>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">{project.title}</h3>
          <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">{project.description}</p>

          {/* Key metrics row */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="p-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-xl font-extrabold text-white tracking-tight">{m.value}</div>
                <div className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Tech chips */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/5 text-white/60">{t}</span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={project.links.caseStudy}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-white transition"
              style={{ background: '#FF4D5A', boxShadow: '0 0 30px rgba(255,77,90,0.4)' }}>
              View Full Case Study <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {project.links.github && project.links.github !== '#' && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass hover:bg-white/10 text-xs text-white/80 transition">
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  const flagship = projects.find((p) => p.slug === 'highways-26');
  const otherProjects = projects.filter((p) => p.slug !== 'highways-26');

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-6">
      <div className="absolute inset-0 radial-red opacity-40 pointer-events-none" />
      <div className="space-wave opacity-70" />
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading eyebrow="Featured Work" title="Products, growth loops, and case studies."
          subtitle="A selection of projects where I applied product thinking, analytics, growth experiments, and project management to move real metrics." />

        {/* Flagship HIGHWAYS'26 card — full width at top */}
        {flagship && (
          <div className="mb-8">
            <FlagshipProjectCard project={flagship} />
          </div>
        )}

        {/* Remaining projects in standard 2-column grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {otherProjects.map((p, i) => <ProjectCard key={p.slug} project={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

// ---------------- LEADERSHIP ----------------
function LeadershipSection() {
  const leadership = experience.filter((exp) => !(
    exp.company.toLowerCase().includes('schneider') || exp.company.toLowerCase().includes('larsen')
  ));

  return (
    <section id="leadership" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Leadership" title="Roles that shaped how I lead."
          subtitle="Community, student, and professional leadership experience that strengthened my execution and collaboration skills." />
        <div className="grid gap-6 md:grid-cols-2">
          {leadership.map((exp, i) => (
            <motion.article key={exp.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.19, 1, 0.22, 1] }}
              className="group glass rounded-2xl p-6 sm:p-7 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2 text-xs text-white/50 mb-1 flex-wrap">
                    <Calendar className="w-3 h-3" />{exp.duration}
                    {exp.location && (<><span className="text-white/20">•</span><MapPin className="w-3 h-3" />{exp.location}</>)}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{exp.role}</h3>
                  <p className="text-sm text-[#FF4D5A] mt-0.5 font-medium">{exp.company}</p>
                </div>
                <Award className="w-5 h-5 text-white/20 shrink-0 group-hover:text-[#FF4D5A] transition" />
              </div>
              <ul className="mt-4 space-y-2">
                {exp.responsibilities.map((r, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-white/65 leading-relaxed">
                    <Circle className="w-1.5 h-1.5 mt-2 shrink-0 fill-[#FF4D5A] text-[#FF4D5A]" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- SKILLS ----------------
const SKILL_ICONS = {
  Product: Rocket, Growth: TrendingUp, Analytics: BarChart3,
  Technical: Cpu, Tools: Wrench, Methodologies: Workflow, AI: Brain,
};

function Skills() {
  const groups = Object.entries(skills);
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Skills" title="The full stack of product & growth."
          subtitle="From discovery to dashboards, from PRDs to prompt engineering — the tools I use to move metrics." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {groups.map(([group, items], gi) => {
            const Icon = SKILL_ICONS[group] || Layers;
            return (
              <motion.div key={group} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: gi * 0.05, ease: [0.19, 1, 0.22, 1] }}
                className="group glass rounded-2xl p-6 hover:border-white/15 hover:bg-white/[0.04] transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="inline-flex p-2 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4 text-[#FF4D5A]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-tight">{group}</h3>
                  <span className="ml-auto text-xs text-white/30">{items.length}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((s, i) => (
                    <motion.span key={s} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.02 * i }}
                      className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/5 text-white/70 hover:text-white hover:bg-white/10 hover:border-white/15 transition-colors cursor-default">
                      {s}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------------- CONTACT ----------------
function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="relative rounded-3xl glass-strong p-10 sm:p-16 text-center overflow-hidden">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(255,77,90,0.2),transparent_60%)] blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-white/60 mb-6">
              <Zap className="w-3 h-3 text-[#FF4D5A]" />Let&apos;s build something
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-gradient leading-[1.05]">Have a role in mind?</h2>
            <p className="mt-5 max-w-lg mx-auto text-white/60">
              I&apos;m actively looking for Growth, Product, and Analytics roles at product-first companies. If your team is hiring — let&apos;s talk.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-white font-medium transition glow-red">
                <Mail className="w-4 h-4" /> {profile.email}
              </a>
              <a href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 text-white font-medium transition">
                <Briefcase className="w-4 h-4" /> {profile.phone}
              </a>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 text-white font-medium transition">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href={profile.resumeUrl} download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 text-white font-medium transition">
                <Download className="w-4 h-4" /> Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ---------------- FOOTER ----------------
function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="relative border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-sm text-white/40">
          © {new Date().getFullYear()} {profile.name}. Crafted with care in Chennai.
        </div>
        <div className="flex items-center gap-1">
          {[
            { icon: Linkedin, href: profile.social.linkedin, label: 'LinkedIn' },
            { icon: Github, href: profile.social.github, label: 'GitHub' },
            { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
              className="p-2.5 rounded-full text-white/50 hover:text-white hover:bg-white/5 transition">
              <s.icon className="w-4 h-4" />
            </a>
          ))}
          <button onClick={scrollTop} aria-label="Back to top"
            className="ml-2 px-3 py-2 rounded-full glass text-xs text-white/70 hover:text-white hover:bg-white/10 transition inline-flex items-center gap-1.5">
            Back to top <ArrowRight className="w-3 h-3 -rotate-90" />
          </button>
        </div>
      </div>
    </footer>
  );
}

// ---------------- MAIN ----------------
function App() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const { scrollYProgress } = useScroll();

  return (
    <main id="main" className="relative min-h-screen bg-[#080808] text-white overflow-x-hidden">
      {mounted && (
        <motion.div style={{ scaleX: scrollYProgress }} className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF4D5A] origin-left z-[60]" />
      )}
      <Navbar />
      <Hero />
      <About />
      <ExperienceTimeline />
      <Projects />
      <LeadershipSection />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
