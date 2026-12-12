import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaArrowLeft, FaExternalLinkAlt, FaCheckCircle } from "react-icons/fa";
import { projectsData } from "../data/portfolioData";

const CaseStudyPage = ({ slug, onBack, onOpenCaseStudy }) => {
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex !== -1 ? projectsData[projectIndex] : projectsData[0];
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
    window.scrollTo(0, 0);
  }, [slug]);

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    window.location.href = `${window.location.pathname}#projects`;
  };

  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <div className="min-h-screen bg-[#030303] text-white relative selection:bg-[#c2a4ff]/30">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#030303]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-white/70 hover:text-[#c2a4ff] transition-colors"
          >
            <FaArrowLeft />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-mono text-white/40 uppercase tracking-widest">
              Project {project.id}
            </span>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white text-black font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[#c2a4ff] transition-colors inline-flex items-center gap-2"
              >
                <span>Open Live / Repo</span>
                <FaExternalLinkAlt className="text-[10px]" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20 space-y-14">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-5"
        >
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#c2a4ff]/15 border border-[#c2a4ff]/40 text-[#c2a4ff] font-mono text-[11px] uppercase tracking-widest">
              {project.id} // {project.category}
            </span>
          </div>
          <h1 className="text-4xl md:text-7xl font-display font-black uppercase tracking-tighter leading-[0.92]">
            {project.title}
          </h1>
          <p className="text-white/65 text-base md:text-xl font-light max-w-3xl leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        {/* Screenshot Gallery */}
        <section className="space-y-3 max-w-2xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#080808] h-[240px] md:h-[340px] flex items-center justify-center p-2 shadow-2xl">
            <img
              src={project.gallery[activeImageIdx] || project.image}
              alt={`${project.title} screenshot ${activeImageIdx + 1}`}
              className="max-w-full max-h-full object-contain rounded-xl"
            />
          </div>
          {project.gallery.length > 1 && (
            <div className="flex items-center justify-center gap-2.5 overflow-x-auto pb-2">
              {project.gallery.map((imgSrc, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-16 h-10 rounded-lg overflow-hidden border transition-all shrink-0 ${
                    activeImageIdx === idx
                      ? "border-[#c2a4ff] ring-2 ring-[#c2a4ff]/50"
                      : "border-white/10 opacity-50 hover:opacity-100"
                  }`}
                >
                  <img src={imgSrc} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Problem & Outcome Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-3xl bg-[#080808] border border-white/10 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-[#c2a4ff]">
              01. Problem &amp; Context
            </h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              {project.caseStudy.problem}
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-[#c2a4ff]/10 border border-[#c2a4ff]/25 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-[#c2a4ff]">
              02. Outcome &amp; Impact
            </h2>
            <p className="text-white/90 text-sm md:text-base leading-relaxed">
              {project.caseStudy.outcome}
            </p>
          </div>
        </section>

        {/* System Architecture Flow */}
        <section className="p-7 md:p-9 rounded-3xl bg-[#080808] border border-white/10 space-y-5">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-[#c2a4ff]">
            03. System Architecture Flow
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            {project.caseStudy.architecture.map((node, idx) => (
              <React.Fragment key={node}>
                <span className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs md:text-sm font-mono text-white">
                  {node}
                </span>
                {idx < project.caseStudy.architecture.length - 1 && (
                  <span className="text-[#c2a4ff] font-mono text-base">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Key Engineering Decisions */}
        <section className="p-7 md:p-9 rounded-3xl bg-[#080808] border border-white/10 space-y-5">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-[#c2a4ff]">
            04. Key Engineering Decisions
          </h2>
          <ul className="space-y-3.5">
            {project.caseStudy.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-white/80 leading-relaxed">
                <FaCheckCircle className="text-[#c2a4ff] mt-1 shrink-0 text-sm" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Tech Stack & Next Case Study */}
        <section className="pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 uppercase"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={`?case-study=${nextProject.slug}`}
            onClick={(e) => {
              if (onOpenCaseStudy) {
                e.preventDefault();
                onOpenCaseStudy(nextProject.slug);
              }
            }}
            className="px-5 py-3 rounded-full border border-[#c2a4ff]/40 bg-[#c2a4ff]/10 text-[#c2a4ff] hover:bg-[#c2a4ff] hover:text-black font-mono text-xs font-bold uppercase tracking-widest transition-colors shrink-0 self-start md:self-auto"
          >
            Next: {nextProject.title} →
          </a>
        </section>
      </main>
    </div>
  );
};

export default CaseStudyPage;

