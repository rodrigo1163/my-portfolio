"use client";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Sistema de Gestão Pecuária",
    tag: "SaaS Multi-Tenant",
    summary:
      "Controle completo de rebanhos, saúde, movimentação e múltiplas propriedades com RBAC.",
    context:
      "SaaS para propriedades rurais: cadastro de animais, saúde, movimentação, localização e gestão de usuários em múltiplas fazendas.",
    problem:
      "Produtores sem controle centralizado de rebanhos, saúde e movimentações; dificuldade para gerenciar equipes e várias propriedades.",
    solution:
      "Plataforma multi-tenant com RBAC: um dono cadastra várias fazendas e define permissões por usuário.",
    howItWorks: [
      "Cadastro de propriedades e fazendas",
      "Controle de rebanhos: saúde, movimentação e localização",
      "Relatórios operacionais",
      "Gestão de usuários e permissões (RBAC)",
      "Arquitetura multi-tenant",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MySQL",
      "Tailwind",
      "TanStack Query",
    ],
    learnings:
      "Modelagem relacional, RBAC e arquitetura multi-tenant em produção.",
  },
  {
    title: "App Socioeconômico Offline-First",
    tag: "SEMASC — Governo",
    summary:
      "Coleta de dados socioeconômicos em campo sem internet; sincronização quando houver conexão.",
    context:
      "Aplicativo para formulário socioeconômico em campo (SEMASC), com uso sem conexão.",
    problem:
      "Agentes em áreas sem cobertura não conseguem usar sistemas que dependem de internet.",
    solution:
      "App React Native com armazenamento local (Expo SQLite) e sincronização com API quando houver conexão.",
    howItWorks: [
      "Formulário socioeconômico preenchido em campo",
      "Dados salvos localmente no dispositivo",
      "Sincronização com API Express e MySQL",
      "Resolução de conflitos na sincronização",
    ],
    technologies: ["React Native", "Expo SQLite", "Express", "MySQL"],
    learnings:
      "Consistência eventual e sincronização offline em cenário real.",
  },
  {
    title: "Automação Industrial — Mondial Eletrodomésticos",
    tag: "Indústria",
    summary:
      "Formulários operacionais, dashboards e exportação Excel/PDF para linhas de produção.",
    context:
      "Ferramentas internas para linhas de produção: formulários, dashboards e exportação de dados.",
    problem:
      "Processos manuais e pouca rastreabilidade nas operações de produção.",
    solution:
      "Sistemas com formulários digitais, dashboards em tempo real e exportação para Excel e PDF.",
    howItWorks: [
      "Formulários operacionais digitais",
      "Dashboards de acompanhamento em tempo real",
      "Exportação para Excel e PDF",
    ],
    technologies: ["PHP", "React", "Next.js", "Node.js", "Express", "MySQL"],
    learnings:
      "Em software corporativo, clareza e eficiência vêm antes de estética.",
  },
];

const Projects = () => {
  return (
    <section id="projetos" className="py-24 md:py-32 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs text-primary tracking-wider uppercase block mb-3">
            Case Studies
          </span>
          <h2 className="font-mono font-bold text-3xl md:text-4xl text-foreground">
            Projetos
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg">
            Três projetos em formato mini case: problema, solução e principais
            entregas.
          </p>
        </motion.div>

        <div className="space-y-4">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
