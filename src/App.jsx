import React, { useEffect, useState, useCallback, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import { Analytics } from "@vercel/analytics/react";

import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import MarqueeSection from "./components/MarqueeSection";
import SocialBar from "./components/SocialBar";
import Cursor from "./components/Cursor";
import M2 from "./components/marquee-1";
import CaseStudyPage from "./components/CaseStudyPage";

import "./index.css";

const App = () => {
  const [caseStudySlug, setCaseStudySlug] = useState(() =>
    new URLSearchParams(window.location.search).get("case-study")
  );
  const [returnProjectSlug, setReturnProjectSlug] = useState(null);
  const skipHashScrollRef = useRef(false);

  const openCaseStudy = useCallback((slug) => {
    skipHashScrollRef.current = false;
    setReturnProjectSlug(null);
    window.history.pushState({ caseStudySlug: slug }, "", `?case-study=${slug}`);
    setCaseStudySlug(slug);
  }, []);

  const closeCaseStudy = useCallback(() => {
    skipHashScrollRef.current = true;
    setReturnProjectSlug(caseStudySlug);
    window.history.pushState({}, "", window.location.pathname);
    setCaseStudySlug(null);
  }, [caseStudySlug]);

  useEffect(() => {
    const handlePopState = () => {
      setCaseStudySlug(new URLSearchParams(window.location.search).get("case-study"));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const spotlight = document.querySelector(".spotlight-element");
    if (spotlight) {
      spotlight.style.left = "0px";
      spotlight.style.top = "0px";
      spotlight.style.willChange = "transform";
    }

    const handleMouseMove = (e) => {
      if (spotlight) {
        spotlight.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        if (spotlight.style.opacity !== "1") {
          spotlight.style.opacity = "1";
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    if (caseStudySlug) {
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }

    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    window.lenis = lenis;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (!skipHashScrollRef.current) {
      if (window.location.hash) {
        window.history.replaceState({}, "", window.location.pathname + window.location.search);
      }
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true, force: true });
    }

    return () => {
      lenis.destroy();
      window.lenis = null;
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [caseStudySlug]);

  if (caseStudySlug) {
    return (
      <>
        <Cursor />
        <div className="noise-overlay" />
        <div className="spotlight-element" />
        <CaseStudyPage
          slug={caseStudySlug}
          onBack={closeCaseStudy}
          onOpenCaseStudy={openCaseStudy}
        />
        <Analytics />
      </>
    );
  }

  return (
    <main className="bg-[#030303] text-white relative">
      <Cursor />
      <div className="noise-overlay" />
      <div className="spotlight-element" />

      <Navbar />

      <section id="hero">
        <HeroSection />
      </section>

      <MarqueeSection />

      <AboutSection />


      <SkillsSection onOpenCaseStudy={openCaseStudy} />
      
      <ExperienceSection onOpenCaseStudy={openCaseStudy} />
      <ProjectsSection
        onOpenCaseStudy={openCaseStudy}
        returnProjectSlug={returnProjectSlug}
        onReturnHandled={() => setReturnProjectSlug(null)}
      />
      <M2 />
      <Contact />

      <SocialBar />
      <Analytics />
    </main>
  );
};

export default App;
