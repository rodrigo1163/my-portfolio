"use client";
import { motion } from "framer-motion";
import { Monitor, Server, Smartphone, Database } from "lucide-react";

const categories = [
  {
    icon: <Monitor className="w-5 h-5" />,
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "TanStack Query"],
  },
  {
    icon: <Server className="w-5 h-5" />,
    title: "Backend",
    skills: ["Node.js", "Express", "APIs REST", "MySQL"],
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    title: "Mobile",
    skills: ["React Native", "Offline-first", "Expo SQLite"],
  },
  {
    icon: <Database className="w-5 h-5" />,
    title: "Dados / Arquitetura",
    skills: ["MySQL", "Multi-tenant", "RBAC", "Sincronização offline", "Dashboards"],
  },
];

const Technologies = () => {
  return (
    <section id="tecnologias" className="py-24 md:py-32 relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs text-primary tracking-wider uppercase block mb-3">
            Stack
          </span>
          <h2 className="font-mono font-bold text-3xl md:text-4xl text-foreground">
            Tecnologias
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg">
            Competências técnicas aplicadas em projetos reais.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-5 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/10 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-primary group-hover:text-primary transition-colors">
                  {cat.icon}
                </div>
                <h3 className="font-mono font-medium text-sm text-foreground">
                  {cat.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
