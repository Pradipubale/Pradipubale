import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const roles = ["MERN Stack Developer", "Full Stack Engineer", "React Developer", "Problem Solver"];

const MagneticButton = ({ children, href, className }: { children: React.ReactNode, href: string, className: string }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  );
};

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [5, -5]);
  const rotateY = useTransform(springX, [-300, 300], [-5, 5]);
  const bgX = useTransform(springX, [-300, 300], [25, -25]);
  const bgY = useTransform(springY, [-300, 300], [25, -25]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const letterAnimation = {
    hidden: { opacity: 0, y: 80, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { delay: 0.5 + i * 0.04, duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    }),
  };

  const name = "PRADIP UBALE";

  return (
    <section
      className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-transparent"
      onMouseMove={handleMouseMove}
    >
      {/* Previous 3D Development Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-void">
        <motion.div
           className="absolute inset-[-5%] w-[110%] h-[110%] mix-blend-screen opacity-20 lg:opacity-40"
           style={{
             backgroundImage: "url('/images/hero-bg.png')",
             backgroundSize: "cover",
             backgroundPosition: "center",
             x: bgX,
             y: bgY
           }}
        />
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: "linear-gradient(hsl(var(--acid)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--acid)) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute size-1 bg-acid rounded-full"
          style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}

      <div className="px-8 md:px-12 lg:px-24 relative z-10">
        <motion.div
          className="flex flex-col gap-6"
          style={{ rotateX, rotateY, perspective: 1000 }}
        >
          {/* Status badge */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="size-2 bg-acid rounded-full"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-acid font-medium tracking-[0.3em] uppercase text-xs">
              Open to Opportunities
            </span>
          </motion.div>

          {/* Name with 3D letter animation */}
          <h1 className="font-display text-[clamp(3rem,11vw,9rem)] leading-[0.85] tracking-tighter uppercase">
            {name.split("").map((char, i) => (
              <motion.span
                key={i}
                className="inline-block"
                custom={i}
                variants={letterAnimation}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.2, color: "hsl(var(--acid))", transition: { duration: 0.15 } }}
                style={{ cursor: "default" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h1>

          {/* Animated role */}
          <div className="h-10 overflow-hidden relative">
            <motion.span
              key={roleIndex}
              className="font-display text-acid text-2xl md:text-3xl uppercase tracking-wider absolute"
              initial={{ y: 40, opacity: 0, filter: "blur(8px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -40, opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {roles[roleIndex]}
            </motion.span>
          </div>

          {/* Description */}
          <motion.p
            className="max-w-[55ch] text-lg md:text-xl text-smoke leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            Passionate MERN Stack Developer with hands-on experience building scalable 
            full-stack applications. Skilled in real-time communication (WebRTC, Socket.io) 
            and crafting responsive, intuitive user experiences.
          </motion.p>

          {/* CTA buttons with glow */}
          <motion.div
            className="flex flex-wrap gap-4 mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <MagneticButton
              href="#projects"
              className="group relative px-8 py-4 bg-acid text-void font-display font-bold text-sm uppercase tracking-wider overflow-hidden block"
            >
              <motion.div
                className="absolute inset-0 bg-foreground"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 group-hover:text-void transition-colors">View Projects</span>
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="group relative px-8 py-4 border border-ghost text-foreground font-display font-bold text-sm uppercase tracking-wider overflow-hidden block"
            >
              <motion.div
                className="absolute inset-0 bg-acid"
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 group-hover:text-void transition-colors">Get In Touch</span>
            </MagneticButton>
            <MagneticButton
              href="https://drive.google.com/file/d/1NrqI3qxFoXBls7pIa15408i7iqn2IseK/view?usp=sharing"
              className="group relative px-8 py-4 border border-ghost text-foreground font-display font-bold text-sm uppercase tracking-wider overflow-hidden block"
            >
              <motion.div
                className="absolute inset-0 bg-acid"
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 group-hover:text-void transition-colors">Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            className="flex flex-wrap gap-12 mt-12 pt-8 border-t border-ghost"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            {[
              { num: "4+", label: "Projects Built" },
              { num: "1+", label: "Year Experience" },
              { num: "6+", label: "Technologies" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + i * 0.15 }}
              >
                <span className="font-display text-4xl md:text-5xl text-acid">{stat.num}</span>
                <span className="text-smoke text-xs uppercase tracking-widest mt-1">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-smoke text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          className="w-px h-8 bg-acid"
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
