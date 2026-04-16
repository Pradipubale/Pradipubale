import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <footer id="contact" className="px-8 md:px-12 lg:px-24 py-24 md:py-32 border-t border-ghost">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <motion.h2
              className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-none"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Let's Build<br />Something<br />
              <span className="text-acid">Together</span>
            </motion.h2>
            <p className="text-smoke text-lg max-w-[50ch]">
              Currently open to full-time roles, freelance projects, and interesting collaborations.
              Let's connect and create something remarkable.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <h5 className="text-acid uppercase tracking-widest text-xs font-bold">Contact</h5>
              <ul className="font-display text-xl uppercase leading-tight space-y-3">
                <li>
                  <a href="mailto:hello@yourname.dev" className="hover:text-acid transition-colors">
                    hello@yourname.dev
                  </a>
                </li>
                <li>
                  <a href="tel:+1234567890" className="hover:text-acid transition-colors">
                    +1 (234) 567-890
                  </a>
                </li>
                <li className="text-smoke">New York, NY</li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h5 className="text-acid uppercase tracking-widest text-xs font-bold">Socials</h5>
              <ul className="font-display text-xl uppercase leading-tight space-y-3">
                <li>
                  <a href="#" className="hover:text-acid transition-colors">GitHub</a>
                </li>
                <li>
                  <a href="#" className="hover:text-acid transition-colors">LinkedIn</a>
                </li>
                <li>
                  <a href="#" className="hover:text-acid transition-colors">Twitter / X</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-ghost flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-smoke text-sm">&copy; 2024 Your Name. All rights reserved.</span>
          <span className="text-ghost font-display text-4xl md:text-6xl uppercase select-none pointer-events-none">
            VOID
          </span>
        </div>
      </div>
    </footer>
  );
};

export default ContactSection;
