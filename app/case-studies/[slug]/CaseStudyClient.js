'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowUpRight, Github, ExternalLink, Sparkles,
  Target, Users, Compass, FileText, ListChecks, LineChart, Layers, TrendingUp, Lightbulb
} from 'lucide-react';

export default function CaseStudyClient({ project }) {
  const cs = project.caseStudy;
  const dashboardImages = project.dashboardImages?.length
    ? project.dashboardImages
    : project.previewImage
      ? [project.previewImage]
      : [];
  const [activeDashboardImage, setActiveDashboardImage] = useState(0);

  const handlePrev = () => {
    setActiveDashboardImage((prev) => (prev - 1 + dashboardImages.length) % dashboardImages.length);
  };

  const handleNext = () => {
    setActiveDashboardImage((prev) => (prev + 1) % dashboardImages.length);
  };

  const blocks = [
    { icon: Target, title: 'Problem Statement', body: cs.problemStatement },
    { icon: Users, title: 'User Research', body: cs.userResearch },
    { icon: Compass, title: 'Product Discovery', body: cs.discovery },
    { icon: Layers, title: 'Solution Design', body: cs.solutionDesign },
  ];

  return (
    <main className="relative min-h-screen bg-[#080808] text-white overflow-x-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 radial-red opacity-60 pointer-events-none" />
      <div className="fixed inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_60%)] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 py-20 sm:py-28">
        {/* Back link */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition mb-10">
            <ArrowLeft className="w-4 h-4" /> Back to portfolio
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-white/60 mb-6">
            <Sparkles className="w-3 h-3 text-[#FF4D5A]" /> Case Study
          </div>
          <p className="text-sm text-[#FF4D5A] font-medium uppercase tracking-wider mb-3">{project.subtitle}</p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-gradient leading-[1.05]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-white/60 leading-relaxed">{project.description}</p>

          {/* Header actions */}
          <div className="mt-8 flex flex-wrap gap-2">
            {project.links?.github && project.links.github !== '#' && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass hover:bg-white/10 text-xs text-white/80">
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            )}
            {project.links?.pdf && (
              <a href={project.links.pdf} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-xs font-medium text-white transition">
                <FileText className="w-3.5 h-3.5" /> View PDF
              </a>
            )}
            {project.links?.demo && project.links.demo !== '#' && !project.links.demo.endsWith('.pdf') && (
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass hover:bg-white/10 text-xs text-white/80">
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
            )}
          </div>

          {/* Tech chips */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/5 text-white/60">{t}</span>
            ))}
          </div>
        </motion.div>

        {/* Metrics banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {(cs.metricsSummary || project.metrics).map((m) => (
            <div key={m.label} className="glass rounded-2xl p-5">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{m.value}</div>
              <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider mt-1">{m.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Narrative blocks */}
        <div className="mt-14 grid gap-5">
          {blocks.map((b, i) => (
            <motion.section key={b.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.05 }} className="glass rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="inline-flex p-2 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20">
                  <b.icon className="w-4 h-4 text-[#FF4D5A]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{b.title}</h2>
              </div>
              <p className="text-white/70 leading-relaxed">{b.body}</p>
            </motion.section>
          ))}

          {/* PRD Highlights */}
          {cs.prd?.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }} className="glass rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex p-2 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20"><FileText className="w-4 h-4 text-[#FF4D5A]" /></div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">PRD Highlights</h2>
              </div>
              <ul className="space-y-2">
                {cs.prd.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/75"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF4D5A] shrink-0" />{p}</li>
                ))}
              </ul>
            </motion.section>
          )}

          {/* User Stories */}
          {cs.userStories?.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }} className="glass rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex p-2 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20"><ListChecks className="w-4 h-4 text-[#FF4D5A]" /></div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">User Stories</h2>
              </div>
              <div className="grid gap-3">
                {cs.userStories.map((s, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/5 text-sm text-white/75 leading-relaxed">“{s}”</div>
                ))}
              </div>
            </motion.section>
          )}

          {/* KPI Framework */}
          {cs.kpiFramework?.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }} className="glass rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="inline-flex p-2 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20"><LineChart className="w-4 h-4 text-[#FF4D5A]" /></div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">KPI Framework</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-[11px] uppercase tracking-widest text-white/40 border-b border-white/5">
                      <th className="pb-3 pr-4 font-medium">Stage</th>
                      <th className="pb-3 pr-4 font-medium">Metric</th>
                      <th className="pb-3 font-medium">Target</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cs.kpiFramework.map((k, i) => (
                      <tr key={i} className="border-b border-white/5 last:border-0">
                        <td className="py-3 pr-4 text-white/80">{k.stage}</td>
                        <td className="py-3 pr-4 text-white/70">{k.metric}</td>
                        <td className="py-3"><span className="px-2.5 py-1 rounded-full text-xs bg-[#FF4D5A]/10 border border-[#FF4D5A]/20 text-[#FF4D5A] font-medium">{k.target}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.section>
          )}

          {/* Dashboard placeholder */}
          <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }} className="glass rounded-2xl p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="inline-flex p-2 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20"><TrendingUp className="w-4 h-4 text-[#FF4D5A]" /></div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">Dashboard Preview</h2>
            </div>
            <div className={`relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#0c0c0c] border border-white/5`}>
              <div className="absolute inset-0 grid-pattern opacity-60" />
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-60`} />
              {dashboardImages.length > 0 ? (
                <>
                  <img
                    key={dashboardImages[activeDashboardImage]}
                    src={dashboardImages[activeDashboardImage]}
                    alt={project.previewAlt || `${project.title} preview`}
                    className="absolute inset-0 w-full h-full object-contain object-center bg-black/10"
                  />
                  {dashboardImages.length > 1 && (
                    <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur hover:bg-black/70"
                      >
                        ← Previous
                      </button>
                      <div className="flex items-center gap-2">
                        {dashboardImages.map((image, index) => (
                          <button
                            key={image}
                            type="button"
                            aria-label={`Show dashboard view ${index + 1}`}
                            onClick={() => setActiveDashboardImage(index)}
                            className={`h-2.5 rounded-full transition-all ${index === activeDashboardImage ? 'w-8 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'}`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur hover:bg-black/70"
                      >
                        Next →
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="inline-flex p-4 rounded-2xl glass-strong mb-3">
                      <TrendingUp className="w-8 h-8 text-[#FF4D5A]" />
                    </div>
                    <div className="text-white/60 text-sm">Interactive dashboard — available on request</div>
                  </div>
                </div>
              )}
            </div>
          </motion.section>

          {/* Learnings */}
          {cs.learnings?.length > 0 && (
            <motion.section initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }} className="glass rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex p-2 rounded-xl bg-[#FF4D5A]/10 border border-[#FF4D5A]/20"><Lightbulb className="w-4 h-4 text-[#FF4D5A]" /></div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">Key Learnings</h2>
              </div>
              <ul className="space-y-2">
                {cs.learnings.map((l, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/75"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF4D5A] shrink-0" />{l}</li>
                ))}
              </ul>
            </motion.section>
          )}
        </div>

        {/* Bottom CTA */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mt-16 rounded-3xl glass-strong p-8 sm:p-12 text-center overflow-hidden relative">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(circle_at_center,rgba(255,77,90,0.2),transparent_60%)] blur-3xl pointer-events-none" />
          <div className="relative">
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-gradient">Want to see more?</h3>
            <p className="mt-3 text-white/60">Check out other case studies or reach out directly.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D5A] hover:bg-[#ff3b4a] text-white font-medium transition glow-red">
                All Projects <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 text-white font-medium transition">
                Get in touch
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
