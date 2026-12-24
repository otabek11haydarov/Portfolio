import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SnowEffect from "@/components/SnowEffect";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { useInteractiveButtons } from "@/hooks/useInteractiveButtons";
import { useInteractiveCards } from "@/hooks/useInteractiveCards";

function PortfolioApp() {
  useInteractiveButtons();
  useInteractiveCards();

  return (
    <div className="min-h-screen bg-[#150d09] text-amber-50 selection:bg-orange-500/30 selection:text-orange-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#f07f3c] focus:text-[#150d09] focus:font-semibold"
      >
        Skip to main content
      </a>
      <SnowEffect />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <PortfolioApp />
    </PortfolioProvider>
  );
}

export default App;
