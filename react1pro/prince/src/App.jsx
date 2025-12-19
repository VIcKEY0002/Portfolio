import { useEffect } from "react";
import Navbar from "./assets/components/Navbar";
import Hero from "./assets/components/Hero";
import Skills from "./assets/components/Skills";
import Projects from "./assets/components/Projects";
import Footer from "./assets/components/Footer";



function App() {

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight;

      const progress = Math.min(scrollY / maxScroll, 1);

      const hue = 220 + progress * 80; // blue → purple
      document.documentElement.style.setProperty(
        "--bg-color",
        `hsl(${hue}, 70%, 12%)`
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Footer />
    </>
  );
}

export default App;
