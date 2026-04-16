import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col justify-end p-8 md:p-12 lg:p-24 border-b border-ghost">
      <motion.div
        className="flex flex-col gap-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="text-acid font-medium tracking-[0.2em] uppercase text-sm">
          Full Stack Developer &bull; Portfolio &copy; 2024
        </span>
        <h1 className="font-display text-[clamp(3rem,12vw,10rem)] leading-[0.85] tracking-tighter uppercase">
          Your<br />Name
        </h1>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
          <p className="max-w-[50ch] text-lg md:text-xl text-smoke leading-relaxed">
            Passionate full-stack developer with expertise in building scalable web applications,
            crafting intuitive user experiences, and solving complex problems with clean, efficient code.
            Currently open to new opportunities.
          </p>
          <motion.div
            className="size-24 md:size-32 rounded-full border border-ghost flex items-center justify-center shrink-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <div className="size-2 bg-acid animate-pulse" />
          </motion.div>
        </div>

        <div className="flex flex-wrap gap-4 mt-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-acid text-void font-display font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-ghost text-foreground font-display font-bold text-sm uppercase tracking-wider hover:border-acid transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
