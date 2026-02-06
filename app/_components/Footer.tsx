const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} — Engenharia de Software
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          Cada linha de código é um passo em direção ao próximo nível.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
