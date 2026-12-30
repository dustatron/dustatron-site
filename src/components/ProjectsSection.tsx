import { projects } from "@/lib/data";
import { Rocket, ExternalLink, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { GlassCard } from "./ui/glass-card";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 bg-primary/5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12"
        >
          <Rocket className="w-8 h-8 text-primary" />
          <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xl font-bold text-foreground hover:text-primary transition-colors"
                    >
                      {project.name}
                      <ExternalLink className="w-4 h-4 text-primary" />
                    </a>
                  </div>
                  <span className="flex items-center gap-1 text-sm text-foreground/60 mt-2 md:mt-0">
                    <Calendar className="w-4 h-4" />
                    {project.period}
                  </span>
                </div>

                <p className="text-foreground/80 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {project.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      className="flex items-start gap-2 text-foreground/70"
                    >
                      <span className="text-primary mt-1.5">•</span>
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs rounded-full bg-background/50 text-foreground/80 border border-border"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
