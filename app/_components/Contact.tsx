"use client";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

const contactLinks = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: "rodrigo.sena1163@gmail.com",
    href: "mailto:rodrigo.sena116@gmail.com",
  },
  {
    icon: <Github className="w-5 h-5" />,
    label: "GitHub",
    value: "github.com/rodrigo1163",
    href: "https://github.com/rodrigo1163",
  },
  {
    icon: <Linkedin className="w-5 h-5" />,
    label: "LinkedIn",
    value: "linkedin.com/in/rodrigosenadev",
    href: "https://linkedin.com/in/rodrigosenadev",
  },
];

const Contact = () => {
  return (
    <section id="contato" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs text-primary tracking-wider uppercase block mb-3">
            Contato
          </span>
          <h2 className="font-mono font-bold text-3xl md:text-4xl text-foreground mb-4">
            Vamos conversar
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Disponível para oportunidades e projetos. Entre em contato por
            qualquer um dos canais abaixo.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-3 px-5 py-3.5 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/20 transition-all duration-300 w-full sm:w-auto group"
            >
              <span className="text-muted-foreground group-hover:text-primary transition-colors">
                {link.icon}
              </span>
              <div className="text-left">
                <span className="text-xs text-muted-foreground block">
                  {link.label}
                </span>
                <span className="text-sm text-foreground font-mono">
                  {link.value}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
