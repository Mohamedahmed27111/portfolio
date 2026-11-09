import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Projects from "@/components/Projects/Projects";
import Experience from "@/components/Experience/Experience";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";
import ScrollEffects from "@/components/ScrollEffects/ScrollEffects";

export default function Home() {
  return (
    <>
      <ScrollEffects />
      <Navbar />
      <main>
        <Hero />
        <div className="centerline" data-reveal="line" aria-hidden="true" />
        <About />
        <div className="centerline" data-reveal="line" aria-hidden="true" />
        <Skills />
        <div className="centerline" data-reveal="line" aria-hidden="true" />
        <Projects />
        <div className="centerline" data-reveal="line" aria-hidden="true" />
        <Experience />
        <div className="centerline" data-reveal="line" aria-hidden="true" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
