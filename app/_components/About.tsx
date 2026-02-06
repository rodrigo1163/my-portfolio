"use client";
import { motion } from "framer-motion";

const timelineItems = [
  {
    period: "Jan/2023",
    title: "Estágio SEMASC — Suporte e Infraestrutura",
    description:
      "Suporte ao usuário, infraestrutura para eventos, configuração de Wi-Fi e impressoras.",
  },
  {
    period: "Ago/2023",
    title: "Início em programação",
    description:
      "JavaScript e TypeScript (curso do básico ao avançado — Luiz Otávio Miranda).",
  },
  {
    period: "Out/2024",
    title: "Estágio Mondial Eletrodomésticos",
    description:
      "PHP, React, Next.js, Node.js, Express, MySQL. Automação para linhas de produção: formulários, dashboards, exportação Excel/PDF.",
  },
  {
    period: "Abr/2025",
    title: "Estágio frontend",
    description:
      "React, Tailwind, shadcn/ui, TanStack Query, Context API e boas práticas.",
  },
  {
    period: "Jan/2026",
    title: "Efetivado programador fullstack",
    description:
      "Atuação em sistema de gestão pecuária SaaS multi-tenant com RBAC.",
  },
];

const About = () => {
  return (
    <section id="sobre" className="py-24 md:py-32 relative">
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
            Trajetória
          </span>
          <h2 className="font-mono font-bold text-3xl md:text-4xl text-foreground">
            Sobre mim
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[320px_1fr] gap-10">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-muted-foreground leading-relaxed text-sm mb-4 text-justify">
              Engenheiro da Computação (Dez/2025). Comecei em suporte e redes na
              SEMASC, entrei na programação com JavaScript/TypeScript e passei
              pela automação industrial na Mondial (PHP, React, Next, Node). Hoje
              atuo como fullstack em um SaaS de gestão de rebanhos: multi-tenant,
              RBAC e foco em impacto direto na operação.
            </p>
            <ul className="text-muted-foreground text-sm space-y-1.5">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1 text-[6px]">●</span>
                Multi-tenant e RBAC em produção
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1 text-[6px]">●</span>
                Apps offline-first com sincronização
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1 text-[6px]">●</span>
                Dashboards e relatórios operacionais
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1 text-[6px]">●</span>
                React, Next.js e stack moderna
              </li>
            </ul>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />

            <div className="space-y-6">
              {timelineItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative pl-7"
                >
                  {/* Dot */}
                  <div className="absolute left-0 top-[6px] w-[15px] h-[15px] rounded-full border-2 border-primary bg-background" />

                  <span className="font-mono text-xs text-primary block mb-1">
                    {item.period}
                  </span>
                  <h3 className="font-mono font-medium text-sm text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
