"use client";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[100dvh] sm:min-h-screen flex items-center justify-center hero-glow overflow-hidden py-16 sm:py-0">
      {/* Subtle grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Glow orb — menor no mobile para não sobrecarregar */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] h-[180px] sm:w-[600px] sm:h-[400px] rounded-full bg-primary/5 blur-[80px] sm:blur-[120px] animate-pulse_glow" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface text-xs sm:text-sm text-muted-foreground mb-5 sm:mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse_glow" />
            Fullstack Developer
          </div>

          {/* Title — hierarquia mais clara no mobile */}
          <h1 className="font-mono font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-4 sm:mb-6">
            Rodrigo Silva de Sena
            <span className="block mt-2 text-lg sm:text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-normal">
              Desenvolvedor fullstack — sistemas que{" "}
              <span className="text-gradient">entregam resultado</span>
            </span>
          </h1>

          {/* Subtitle — texto mais legível no mobile */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 px-1">
            Trajetória em suporte e redes, automação industrial e hoje atuo em
            produto: SaaS multi-tenant, apps offline-first e dashboards para
            operação real.
          </p>

          {/* CTAs — botões full width no mobile, melhor toque */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-all duration-200 glow-border"
            >
              Ver projetos
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-lg border border-border bg-surface text-foreground font-medium text-sm hover:bg-surface-hover transition-all duration-200"
            >
              <Mail className="w-4 h-4" />
              Contato
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator — menos intrusivo no mobile */}
      <motion.div
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-hidden
      >
        <ArrowDown className="w-5 h-5 text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default Hero;
