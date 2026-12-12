import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaExternalLinkAlt, FaLayerGroup, FaCheckCircle } from "react-icons/fa";
import SpotlightCard from "./SpotlightCard";

const experiences = [
  {
    id: "01",
    role: "Web Developer Intern",
    company: "OnIT India",
    period: "15 Oct 2025 – 15 Jun 2026",
    duration: "8 Months",
    type: "Hyperlocal Platform",
    highlights: [
      "Contributed to the development of OnIT India, a hyperlocal campus task and opportunity platform.",
      "Worked on website development and improvements supporting the platform’s user-facing experience.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "REST APIs", "Socket.io"],
    liveUrl: "https://www.onitindia.com",
    caseStudySlug: "onit-india",
  },
];

const ExperienceSection = ({ onOpenCaseStudy }) => {
  return (
    <section
      id="experience"
      className="relative w-full py-24 md:py-32 bg-[#030303] overflow-hidden scroll-mt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-10 bg-[#c2a4ff]" />
              <span className="text-[#c2a4ff] font-mono text-xs tracking-[0.35em] uppercase">
                Industry Track
              </span>
            </div>
            <h2
              className="font-display font-black text-white uppercase leading-[0.85] tracking-tighter"
              style={{ fontSize: "clamp(2.5rem, 8vw, 6.5rem)" }}
            >
              EXPER<span className="text-[#c2a4ff]">IENCE.</span>
            </h2>
          </div>

          <p className="text-white/45 text-xs md:text-sm font-mono uppercase tracking-widest max-w-xs">
            Real-world product engineering &amp; user-facing delivery
          </p>
        </div>

        {/* Experience Timeline Cards */}
        <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-6 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#c2a4ff]/60 before:via-white/10 before:to-transparent">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="md:pl-16 relative"
            >
              {/* Timeline Node */}
              <div className="hidden md:flex absolute left-[18px] top-9 w-3.5 h-3.5 rounded-full bg-[#c2a4ff] ring-4 ring-[#c2a4ff]/20 shadow-[0_0_15px_#c2a4ff]" />

              <SpotlightCard className="bg-[#060606] border border-white/10 rounded-3xl p-7 md:p-10 hover:border-[#c2a4ff]/40 transition-colors relative overflow-hidden group">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#c2a4ff]/15 border border-[#c2a4ff]/30 text-[#c2a4ff] text-sm">
                        <FaBriefcase />
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-white/60">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-4xl font-display font-black text-white uppercase tracking-tight pt-1">
                      {exp.role}
                    </h3>
                    <p className="text-[#c2a4ff] font-mono text-sm md:text-base uppercase tracking-wider font-bold">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col md:items-end gap-1.5 shrink-0">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#c2a4ff]/10 border border-[#c2a4ff]/30 text-[#c2a4ff] font-mono text-xs uppercase tracking-wider">
                      {exp.period}
                    </span>
                    <span className="text-white/40 font-mono text-[11px] uppercase tracking-widest">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="py-6 space-y-3">
                  {exp.highlights.map((item, hIdx) => (
                    <li
                      key={hIdx}
                      className="flex items-start gap-3 text-white/75 text-sm md:text-base font-light leading-relaxed"
                    >
                      <FaCheckCircle className="text-[#c2a4ff] mt-1 shrink-0 text-xs" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack & Actions */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-white/60 uppercase tracking-wider"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {exp.caseStudySlug && (
                      <a
                        href={`?case-study=${exp.caseStudySlug}`}
                        onClick={(e) => {
                          if (onOpenCaseStudy) {
                            e.preventDefault();
                            onOpenCaseStudy(exp.caseStudySlug);
                          }
                        }}
                        className="px-4 py-2 rounded-full bg-[#c2a4ff]/15 border border-[#c2a4ff]/40 text-[#c2a4ff] hover:bg-[#c2a4ff] hover:text-black text-[11px] font-mono font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                      >
                        <FaLayerGroup />
                        <span>Case Study →</span>
                      </a>
                    )}
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full bg-white text-black hover:bg-[#c2a4ff] text-[11px] font-mono font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                      >
                        <span>Visit Live</span>
                        <FaExternalLinkAlt className="text-[10px]" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

