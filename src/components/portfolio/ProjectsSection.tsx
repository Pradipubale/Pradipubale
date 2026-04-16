import { motion } from "framer-motion";

const projects = [
  {
    num: "01",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "#",
  },
  {
    num: "02",
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates, kanban boards, and team analytics.",
    tags: ["Next.js", "PostgreSQL", "WebSocket", "Tailwind"],
    link: "#",
  },
  {
    num: "03",
    title: "AI Chat Interface",
    description: "Conversational AI platform with natural language processing, context awareness, and multi-model support.",
    tags: ["TypeScript", "Python", "OpenAI", "Redis"],
    link: "#",
  },
  {
    num: "04",
    title: "Portfolio CMS",
    description: "Headless CMS for creatives with drag-and-drop editing, media optimization, and multi-language support.",
    tags: ["React", "GraphQL", "AWS S3", "Prisma"],
    link: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="px-8 md:px-12 lg:px-24 mb-16 md:mb-20">
        <motion.h2
          className="font-display text-4xl md:text-5xl uppercase tracking-tighter"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>
      </div>

      <div className="flex flex-col">
        {projects.map((project, i) => (
          <motion.div
            key={project.num}
            className="group border-t border-ghost last:border-b"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between px-8 md:px-12 lg:px-24 py-10 md:py-14 transition-colors hover:bg-acid/5 cursor-pointer">
              <div className="flex flex-col gap-3 flex-1">
                <span className="text-smoke font-mono text-sm">
                  {project.num} / {String(projects.length).padStart(2, "0")}
                </span>
                <h3 className="font-display text-3xl md:text-5xl lg:text-6xl uppercase group-hover:text-acid transition-colors">
                  {project.title}
                </h3>
                <p className="text-smoke max-w-[55ch] text-base md:text-lg mt-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 border border-ghost text-xs uppercase tracking-wider text-smoke"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 lg:mt-0 size-12 flex items-center justify-center border border-ghost group-hover:border-acid transition-colors shrink-0">
                <span className="text-xl leading-none group-hover:text-acid transition-colors">→</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
