    import About from "./_components/About";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Projects from "./_components/Projects";
import Technologies from "./_components/Technologies";
import Footer from "./_components/Footer";
import Contact from "./_components/Contact";

export default function Home() {
  return   <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Technologies />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
}
