import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  FaReact, FaNodeJs, FaGitAlt, FaDocker, FaCode, FaBrain, FaServer,
  FaPython, FaJava, FaHtml5, FaCss3Alt, FaGithub, FaKey, FaDatabase, FaRobot
} from "react-icons/fa";
import {
  SiJavascript, SiExpress, SiRedux, SiMongodb, SiMongoose,
  SiFirebase, SiCloudinary, SiPuppeteer
} from "react-icons/si";
import { projectsData, skillProofMap } from "../data/portfolioData";

const skillCategories = [
  {
    id: "01",
    title: "Frontend & Languages",
    desc: "Interactive, state-driven interfaces paired with strong multi-language engineering fundamentals across JavaScript, Python, and Java.",
    icon: <FaReact />,
    color: "from-[#c2a4ff] to-[#7a4bd4]",
    skills: [
      { name: "React.js", icon: <FaReact className="text-[#61DAFB]" /> },
      { name: "Redux", icon: <SiRedux className="text-[#764ABC]" /> },
      { name: "HTML5", icon: <FaHtml5 className="text-[#E34F26]" /> },
      { name: "CSS3", icon: <FaCss3Alt className="text-[#1572B6]" /> },
      { name: "JavaScript (ES6+)", icon: <SiJavascript className="text-[#F7DF1E]" /> },
      { name: "Python", icon: <FaPython className="text-[#3776AB]" /> },
      { name: "Java", icon: <FaJava className="text-[#ED8B00]" /> },
    ],
  },
  {
    id: "02",
    title: "Backend & Database",
    desc: "Scalable REST architectures, stateless JWT security, and optimized MongoDB/Mongoose data modeling.",
    icon: <FaDatabase />,
    color: "from-[#4ade80] to-[#22c55e]",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="text-white" /> },
      { name: "REST APIs", icon: <FaCode className="text-[#D4AF37]" /> },
      { name: "JWT Authentication", icon: <FaKey className="text-[#c2a4ff]" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#47A248]" /> },
      { name: "Mongoose", icon: <SiMongoose className="text-[#880000]" /> },
      { name: "Database Optimization", icon: <FaServer className="text-emerald-400" /> },
    ],
  },
  {
    id: "03",
    title: "AI, Automation & Tools",
    desc: "Intelligent NLP/ML workflows, automated web scraping pipelines, and containerized cloud delivery.",
    icon: <FaBrain />,
    color: "from-[#60a5fa] to-[#3b82f6]",
    skills: [
      { name: "NLP", icon: <FaBrain className="text-cyan-400" /> },
      { name: "Web Scraping (Puppeteer, Cheerio)", icon: <SiPuppeteer className="text-[#40B5A4]" /> },
      { name: "Basic ML", icon: <FaRobot className="text-emerald-400" /> },
      { name: "Git", icon: <FaGitAlt className="text-[#F05032]" /> },
      { name: "GitHub", icon: <FaGithub className="text-white" /> },
      { name: "Docker", icon: <FaDocker className="text-[#2496ED]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" /> },
      { name: "Cloudinary", icon: <SiCloudinary className="text-[#3448C5]" /> },
    ],
  },
];

const SkillCard = ({
  i,
  title,
  desc,
  id,
  icon,
  color,
  skills,
  progress,
  range,
  targetScale,
  selectedSkill,
  onSelectSkill,
  onSelectProject,
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(progress, range, [1, targetScale]);

  const activeInThisCard = skills.find((s) => s.name === selectedSkill);
  const proof = activeInThisCard ? skillProofMap[activeInThisCard.name] : null;
  const matchingProjects = proof
    ? projectsData.filter((p) => proof.projects.includes(p.slug))
    : [];

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="flex flex-col justify-between relative -top-[20%] min-h-[560px] md:h-[540px] w-[92vw] md:w-[1020px] rounded-3xl p-6 md:p-10 border border-white/10 bg-[#050505] shadow-2xl origin-top overflow-hidden group"
      >
        {/* Colorful Gradient Backdrop */}
        <div
          className={`absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br ${color} opacity-10 blur-[100px] rounded-full pointer-events-none group-hover:opacity-20 transition-opacity duration-500`}
        />

        {/* Header Section of the Card */}
        <div className="flex justify-between items-start z-10 mb-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-white text-lg">
                {icon}
              </span>
              <h2 className="text-2xl md:text-4xl font-display font-bold text-white uppercase tracking-tight">
                {title}
              </h2>
            </div>
            <p className="text-white/50 text-xs md:text-sm font-light max-w-xl leading-relaxed pl-13">
              {desc}
            </p>
          </div>
          <span className="text-5xl md:text-7xl font-display font-black text-white/5 select-none">{id}</span>
        </div>

        {/* Interactive Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 z-10 overflow-y-auto md:overflow-visible pr-1">
          {skills.map((skill) => {
            const isSelected = selectedSkill === skill.name;
            const skillCount = skillProofMap[skill.name]?.projects?.length || 0;

            return (
              <button
                type="button"
                key={skill.name}
                onClick={() => onSelectSkill(isSelected ? null : skill.name)}
                className={`flex items-center justify-between gap-2 p-3 rounded-xl border text-left transition-all group/skill ${
                  isSelected
                    ? "bg-[#c2a4ff]/15 border-[#c2a4ff]/60 shadow-[0_0_20px_rgba(194,164,255,0.15)]"
                    : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xl shrink-0 transition-transform group-hover/skill:scale-110">
                    {skill.icon}
                  </span>
                  <span
                    className={`text-[11px] font-mono uppercase tracking-wider truncate ${
                      isSelected ? "text-white font-bold" : "text-white/70"
                    }`}
                  >
                    {skill.name}
                  </span>
                </div>
                {skillCount > 0 && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full shrink-0 ${
                      isSelected ? "bg-[#c2a4ff] text-black font-bold" : "bg-white/10 text-white/40"
                    }`}
                  >
                    {skillCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Employer Proof Bar */}
        <div className="z-10 mt-5 pt-4 border-t border-white/10 min-h-[84px] flex items-center">
          <AnimatePresence mode="wait">
            {activeInThisCard && proof ? (
              <motion.div
                key={activeInThisCard.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="w-full flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#c2a4ff]">
                      Proof of Work // {activeInThisCard.name}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-white/80 font-light">{proof.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {matchingProjects.length > 0 ? (
                    matchingProjects.map((proj) => (
                      <a
                        key={proj.slug}
                        href={`?case-study=${proj.slug}`}
                        onClick={(e) => {
                          if (onSelectProject) {
                            e.preventDefault();
                            onSelectProject(proj.slug);
                          }
                        }}
                        className="px-3 py-1.5 rounded-full bg-white text-black text-[11px] font-mono font-bold uppercase tracking-wider hover:bg-[#c2a4ff] transition-colors flex items-center gap-1.5"
                      >
                        <span>{proj.title}</span>
                        <span>→</span>
                      </a>
                    ))
                  ) : (
                    <span className="px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-[10px] font-mono uppercase tracking-wider text-white/60">
                      Core OOP &amp; DSA Foundation
                    </span>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex items-center justify-between text-white/35 text-xs font-mono uppercase tracking-widest"
              >
                <span>Click any skill above to inspect how it is used &amp; matching projects</span>
                <span className="hidden md:inline text-[#c2a4ff]/70">Interactive Proof</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className={`h-full bg-gradient-to-r ${color} origin-left`}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default function SkillsSection({ onOpenCaseStudy }) {
  const container = useRef(null);
  const [selectedSkill, setSelectedSkill] = useState("React.js");

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={container} id="skills" className="bg-[#030303] relative mt-32 scroll-mt-20">
      {/* Section Intro (Sticky Header) */}
      <div className="h-[50vh] flex flex-col items-center justify-center sticky top-0 z-0 px-4">
        <span className="text-[#c2a4ff] font-mono text-xs tracking-[0.4em] uppercase mb-4">
          Full Stack Arsenal
        </span>
        <h2 className="text-[12vw] md:text-[10vw] font-display font-black text-white leading-[0.8] uppercase tracking-tighter text-center">
          THE <br /> <span className="text-white/20">TECH.</span>
        </h2>
      </div>

      {/* Cards Container */}
      <div className="relative z-10 pb-[20vh]">
        {skillCategories.map((category, i) => {
          const targetScale = 1 - (skillCategories.length - i) * 0.05;

          return (
            <SkillCard
              key={category.id}
              i={i}
              {...category}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
              onSelectProject={onOpenCaseStudy}
            />
          );
        })}
      </div>
    </div>
  );
}
