import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    num: "01",
    title: "InstaMeet",
    subtitle: "Peer-to-Peer Video Calling App",
    description:
      "Built a real-time P2P video calling app using WebRTC with low-latency streaming. Used Socket.io for signaling and real-time communication. Implemented JWT-based authentication with responsive UI.",
    tags: ["React.js", "Node.js", "MongoDB", "WebRTC", "Socket.io"],
    status: "LIVE",
  },
  {
    num: "02",
    title: "AI Mock Interviewer",
    subtitle: "AI-Powered Interview Prep Platform",
    description:
      "Developed an AI-based platform for interview preparation with intuitive UI. Built optimized REST APIs for efficient processing and deployed backend on AWS.",
    tags: ["React.js", "Python", "AWS", "REST APIs"],
    
  },
  {
    num: "03",
    title: "Sipxo",
    subtitle: "Order & Delivery Management System",
    description:
      "Built multi-platform system including Customer, Delivery, Warehouse, and Admin apps. Implemented real-time synchronization, QR-based inventory tracking, and role-based access control.",
    tags: ["React", "React Native", "Node.js", "PostgreSQL"],
    
  },
  {
    num: "04",
    title: "Listify",
    subtitle: "Property Rental Marketplace",
    description:
      "Built full-stack Airbnb-style rental platform with secure JWT authentication. Integrated Cloudinary for image uploads. Deployed on Render.",
    tags: ["React.js", "Node.js", "MongoDB", "Cloudinary"],
    status: "LIVE",
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });
  
  const arrowX = useTransform(springX, [-100, 100], [-5, 5]);
  const rotateX = useTransform(springY, [-100, 100], [3, -3]);
  const rotateY = useTransform(springX, [-500, 500], [-5, 5]);

  const liveLinkMap: Record<string, string> = {
    "InstaMeet": "https://callappfrontend.onrender.com/",
    "Listify": "https://mejorproject-0ria.onrender.com/listings",
  };
  const projectUrl = liveLinkMap[project.title];

  const outerClassName = "group border-t border-ghost last:border-b relative overflow-hidden block";
  
  const innerContent = (
    <>
      {/* Vercel-style Interactive Spotlight Overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            () => `radial-gradient(600px circle at ${x.get()}px ${y.get()}px, hsl(var(--acid) / 0.08), transparent 40%)`
          ),
        }}
      />

      {/* Animated highlight bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-acid"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: hovered && projectUrl ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ originY: 0 }}
      />

      <div className={`flex flex-col lg:flex-row items-start lg:items-center justify-between px-8 md:px-12 lg:px-24 py-10 md:py-14 transition-colors ${projectUrl ? 'hover:bg-acid/[0.03] cursor-pointer' : ''}`}>
        <div className="flex flex-col gap-3 flex-1">
          <div className="flex items-center gap-4">
            <span className="text-smoke font-mono text-sm">
              {project.num}
            </span>
            <motion.span
              className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-acid/10 text-acid border border-acid/20"
              animate={{ opacity: hovered ? 1 : 0.6 }}
            >
              {project.status}
            </motion.span>
          </div>
          <motion.h3
            className="font-display text-3xl md:text-5xl lg:text-6xl uppercase transition-colors"
            animate={{ color: hovered && projectUrl ? "hsl(var(--acid))" : "hsl(var(--foreground))" }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>
          <span className="text-acid/70 font-display text-sm uppercase tracking-widest">
            {project.subtitle}
          </span>
          <motion.p
            className="text-smoke max-w-[55ch] text-base md:text-lg mt-1"
            animate={{ opacity: hovered ? 1 : 0.7 }}
          >
            {project.description}
          </motion.p>
          <div className="flex flex-wrap gap-2 mt-3">
            {project.tags.map((tag, i) => (
              <motion.span
                key={tag}
                className="px-3 py-1 border border-ghost text-xs uppercase tracking-wider text-smoke"
                whileHover={{ borderColor: "hsl(var(--acid))", color: "hsl(var(--acid))" }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + i * 0.05 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
        {projectUrl && (
          <motion.div
            className="mt-6 lg:mt-0 size-14 flex items-center justify-center border border-ghost shrink-0"
            animate={{
              borderColor: hovered ? "hsl(var(--acid))" : "hsl(var(--ghost))",
              rotate: hovered ? 45 : 0,
            }}
            transition={{ duration: 0.3 }}
            style={{ x: arrowX }}
          >
            <span className="text-2xl leading-none">→</span>
          </motion.div>
        )}
      </div>
    </>
  );

  const motionProps = {
    className: outerClassName,
    initial: { opacity: 0, x: -50 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => {
      setHovered(false);
    },
    onMouseMove: (e: React.MouseEvent) => {
      const rect = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - rect.left); // Update to raw coordinates for spotlight
      y.set(e.clientY - rect.top);
    },
    style: { perspective: 1200 }
  };

  if (projectUrl) {
    return (
      <motion.a
        href={projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        {...motionProps}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.div {...motionProps}>
      {innerContent}
    </motion.div>
  );
  
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="px-8 md:px-12 lg:px-24 mb-16 md:mb-20">
        <motion.div
          className="flex items-end gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="font-display text-4xl md:text-5xl uppercase tracking-tighter"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          <motion.div
            className="hidden md:block h-px flex-1 bg-ghost"
            initial={{ scaleX: 0, originX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </motion.div>
      </div>

      <div className="flex flex-col">
        {projects.map((project, i) => (
          <ProjectCard key={project.num} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
