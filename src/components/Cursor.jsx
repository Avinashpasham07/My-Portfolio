import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

const Cursor = () => {
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const variantRef = useRef("default");
  const visibleRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setIsVisible(false);
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      let nextVariant = "default";
      if (target.closest("a, button, input, textarea, .nav-link, .magnetic-wrap, .social-icon, .pointer-hover")) {
        nextVariant = "interactive";
      } else if (target.closest("h1, h2, h3, h4, h5, h6, p, span, li, .text-hover")) {
        nextVariant = "text";
      }

      if (variantRef.current !== nextVariant) {
        variantRef.current = nextVariant;
        setCursorVariant(nextVariant);
      }
    };

    window.addEventListener("mousemove", moveMouse, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleMouseOver);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  const variants = {
    default: {
      height: 10,
      width: 10,
      backgroundColor: "#c2a4ff",
      border: "0px solid transparent",
      opacity: 0.95,
      scale: isClicked ? 0.75 : 1,
    },
    interactive: {
      height: 22,
      width: 22,
      backgroundColor: "rgba(194, 164, 255, 0.22)",
      border: "1.5px solid #c2a4ff",
      opacity: 1,
      scale: isClicked ? 0.85 : 1,
    },
    text: {
      height: 14,
      width: 14,
      backgroundColor: "rgba(194, 164, 255, 0.45)",
      border: "1px solid rgba(194, 164, 255, 0.8)",
      opacity: 0.9,
      scale: isClicked ? 0.8 : 1,
    },
    hidden: {
      height: 0,
      width: 0,
      opacity: 0,
    },
  };

  return (
    <motion.div
      variants={variants}
      animate={isVisible ? cursorVariant : "hidden"}
      transition={{ duration: 0.12, ease: "easeOut" }}
      style={{
        x: mouseX,
        y: mouseY,
        translateX: "-50%",
        translateY: "-50%",
        top: 0,
        left: 0,
        position: "fixed",
        pointerEvents: "none",
        zIndex: 9999,
        borderRadius: "50%",
        willChange: "transform",
      }}
      className="hidden md:block"
    />
  );
};

export default Cursor;
