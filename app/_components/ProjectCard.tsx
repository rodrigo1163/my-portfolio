"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Layers, Lightbulb, Wrench, Zap, BookOpen, Code2 } from "lucide-react";

interface Project {
  title: string;
  tag: string;
  summary: string;
  context: string;
  problem: string;
  solution: string;
  howItWorks: string[];
  technologies: string[];
  learnings: string;
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div
        className={`border rounded-xl transition-all duration-300 ${
          isOpen
            ? "border-primary/20 glow-border bg-card"
            : "border-border bg-card/50 hover:border-border hover:bg-card"
        }`}
      >
        {/* Header - always visible */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs text-primary tracking-wider uppercase">
                {project.tag}
              </span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {project.technologies.slice(0, 3).join(" · ")}
              </span>
            </div>
            <h3 className="font-mono font-semibold text-lg text-foreground leading-snug">
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
              {project.summary}
            </p>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-muted-foreground mt-1 transition-transform duration-300 flex-shrink-0 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Expandable content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 border-t border-border pt-5">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Contexto */}
                  <DetailBlock
                    icon={<BookOpen className="w-4 h-4" />}
                    title="Contexto"
                    content={project.context}
                  />

                  {/* Problema */}
                  <DetailBlock
                    icon={<Zap className="w-4 h-4" />}
                    title="Problema"
                    content={project.problem}
                  />

                  {/* Solução */}
                  <DetailBlock
                    icon={<Wrench className="w-4 h-4" />}
                    title="Solução"
                    content={project.solution}
                  />

                  {/* Como funciona */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="w-4 h-4 text-primary" />
                      <h4 className="font-mono text-sm font-medium text-foreground">
                        Principais entregas
                      </h4>
                    </div>
                    <ul className="space-y-1.5">
                      {project.howItWorks.map((item, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-1.5 text-[6px]">●</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-6 pt-5 border-t border-border">
                  <div className="flex items-center gap-2 mb-3">
                    <Code2 className="w-4 h-4 text-primary" />
                    <h4 className="font-mono text-sm font-medium text-foreground">
                      Tecnologias
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Aprendizados */}
                <div className="mt-5 pt-5 border-t border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Lightbulb className="w-4 h-4 text-primary" />
                    <h4 className="font-mono text-sm font-medium text-foreground">
                      Aprendizados
                    </h4>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.learnings}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const DetailBlock = ({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: string;
}) => (
  <div>
    <div className="flex items-center gap-2 mb-2">
      <span className="text-primary">{icon}</span>
      <h4 className="font-mono text-sm font-medium text-foreground">{title}</h4>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
  </div>
);

export default ProjectCard;
