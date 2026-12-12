import React, { useRef, useCallback, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaLayerGroup } from "react-icons/fa";
import Magnetic from "./Magnetic";
import { projectsData } from "../data/portfolioData";

const ProjectsSection = ({ onOpenCaseStudy, returnProjectSlug, onReturnHandled }) => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // 8 screens total (1 Intro + 7 Projects) -> 0% to -87.5%
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-87.5%"]);

  const scrollToSlide = useCallback((slideIndex, immediate = false) => {
    const el = sectionRef.current;
    if (!el) return;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetY = sectionTop + (slideIndex / projectsData.length) * scrollable;

    if (immediate) {
      window.scrollTo(0, targetY);
      if (window.lenis) {
        window.lenis.resize();
        window.lenis.scrollTo(targetY, { immediate: true, force: true });
      }
      window.dispatchEvent(new Event("scroll"));
      return;
    }

    if (window.lenis) {
      window.lenis.resize();
      window.lenis.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (!returnProjectSlug) return;
    const idx = projectsData.findIndex((p) => p.slug === returnProjectSlug);
    if (idx === -1) {
      onReturnHandled?.();
      return;
    }

    const timer = setTimeout(() => {
      scrollToSlide(idx + 1, true);
      onReturnHandled?.();
    }, 90);

    return () => clearTimeout(timer);
  }, [returnProjectSlug, onReturnHandled, scrollToSlide]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative h-[800vh] bg-[#030303] overflow-visible scroll-mt-20"
    >
      {/* Ambient Background */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />

      {/* Sticky Container for Horizontal Movement */}
      <div className="sticky top-0 h-screen flex flex-col overflow-hidden">
        {/* Animated Horizontal Strip */}
        <div className="flex-1 flex items-center relative z-10">
          <motion.div style={{ x }} className="flex h-full">
            {/* SLIDE 0: Intro Title */}
            <div className="w-screen flex-shrink-0 h-screen flex flex-col items-center justify-center relative z-20 px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="text-center"
              >
                <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-[#c2a4ff] to-transparent mx-auto mb-8" />
                <h2 className="text-[15vw] leading-[0.8] font-display font-black text-white uppercase tracking-tighter">
                  M
                  <span className="mb-6 text-transparent bg-clip-text bg-gradient-to-br from-[#c2a4ff] to-white/20">
                    y
                  </span>
                </h2>
                <h2 className="text-[15vw] leading-[0.8] font-display font-black text-white/5 uppercase tracking-tighter -mt-4 md:-mt-8">
                  WORK.
                </h2>
                <p className="mt-8 text-[#c2a4ff] font-mono text-xs md:text-sm tracking-[0.4em] uppercase">
                  Scroll or Jump Below to Inspect Architecture
                </p>
              </motion.div>
            </div>

            {/* SLIDES 1-7: Projects */}
            {projectsData.map((project) => (
              <div
                key={project.slug}
                className="w-screen flex-shrink-0 h-screen flex items-center justify-center p-4 md:p-16"
              >
                <div className="w-full max-w-[1400px] h-[82vh] md:h-[78vh] grid grid-rows-[38%_62%] md:grid-rows-1 md:grid-cols-2 gap-0 rounded-[2rem] overflow-hidden border border-white/10 bg-[#050505] shadow-2xl relative group">
                  {/* LEFT/TOP: Visuals */}
                  <div className="relative overflow-hidden border-b md:border-b-0 md:border-r border-white/10 bg-black/40">
                    <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain grayscale-0 hover:grayscale transition-all duration-700"
                    />
                    <div className="absolute top-6 left-6 z-20">
                      <span className="text-7xl md:text-8xl font-display font-black text-white/10 leading-none">
                        {project.id}
                      </span>
                    </div>
                  </div>

                  {/* RIGHT/BOTTOM: Details */}
                  <div className="relative flex flex-col justify-between p-6 md:p-12 bg-[#080808]/95 backdrop-blur-xl overflow-y-auto md:overflow-y-visible custom-scrollbar">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-3 md:mb-5">
                        <div className="h-[1px] w-8 md:w-12 bg-[#c2a4ff]" />
                        <span className="text-[#c2a4ff] font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-3xl md:text-6xl font-display font-black text-white uppercase tracking-tighter mb-4 md:mb-6 leading-[0.9]">
                        {project.title}
                      </h3>

                      <p className="text-white/60 text-sm md:text-lg font-light leading-relaxed mb-5 md:mb-8 max-w-xl">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] md:text-xs text-white/60 font-mono uppercase tracking-wider hover:border-[#c2a4ff]/50 hover:text-white transition-colors cursor-default"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center gap-4 md:gap-6">
                      {project.link && (
                        <Magnetic strength={0.3}>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 group/btn"
                          >
                            <div className="w-11 h-11 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-black transition-all duration-300">
                              <span className="text-lg md:text-xl -rotate-45 group-hover/btn:rotate-0 transition-transform duration-300">
                                →
                              </span>
                            </div>
                            <span className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-white/60 uppercase group-hover/btn:text-white transition-colors">
                              View Deployment
                            </span>
                          </a>
                        </Magnetic>
                      )}

                      <a
                        href={`?case-study=${project.slug}`}
                        onClick={(e) => {
                          if (onOpenCaseStudy) {
                            e.preventDefault();
                            onOpenCaseStudy(project.slug);
                          }
                        }}
                        className="px-5 py-3 rounded-full bg-[#c2a4ff]/15 border border-[#c2a4ff]/40 text-[#c2a4ff] hover:bg-[#c2a4ff] hover:text-black text-[11px] font-mono font-bold uppercase tracking-widest transition-all inline-flex items-center gap-2"
                      >
                        <FaLayerGroup />
                        <span>Case Study / Architecture →</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Quick-Jump Project Bar */}
        <div className="relative z-20 px-4 pb-4 flex justify-center">
          <div className="flex items-center gap-1.5 md:gap-2 px-3 py-2 rounded-full bg-[#0a0a0a]/90 border border-white/10 backdrop-blur-md overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => scrollToSlide(0)}
              className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-white/50 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              Intro
            </button>
            {projectsData.map((proj, idx) => (
              <button
                type="button"
                key={proj.slug}
                onClick={() => scrollToSlide(idx + 1)}
                className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-white/60 hover:text-black hover:bg-[#c2a4ff] transition-colors shrink-0"
              >
                {proj.id} {proj.title}
              </button>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full bg-[#c2a4ff] origin-left shadow-[0_0_15px_#c2a4ff]"
          />
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
