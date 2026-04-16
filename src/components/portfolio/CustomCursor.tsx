import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth trailing effect
  const springX = useSpring(cursorX, { damping: 25, stiffness: 400, mass: 0.5 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 400, mass: 0.5 });
  
  // Delayed softer tail
  const tailX = useSpring(cursorX, { damping: 30, stiffness: 200, mass: 1 });
  const tailY = useSpring(cursorY, { damping: 30, stiffness: 200, mass: 1 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  // Hide default cursor globally
  useEffect(() => {
    document.body.style.cursor = "none";
    
    // Also try to override pointer elements on hover if needed
    const style = document.createElement("style");
    style.innerHTML = `
      * { cursor: none !important; }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.body.style.cursor = "auto";
      document.head.removeChild(style);
    };
  }, []);

  if (typeof window === "undefined") return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full bg-stark mix-blend-difference"
        style={{
          x: springX,
          y: springY,
          width: 12,
          height: 12,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full border border-acid/50 bg-acid/10 shadow-[0_0_20px_rgba(163,230,53,0.5)]"
        style={{
          x: tailX,
          y: tailY,
          width: 40,
          height: 40,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  );
};

export default CustomCursor;
