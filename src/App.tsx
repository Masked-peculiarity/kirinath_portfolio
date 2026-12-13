import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import EducationExperience from "./sections/EducationExperience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

export default function App() {
  const { dark, toggle } = useTheme();
  return (
    <>
      <Navbar dark={dark} toggle={toggle} />
      <main>
        <Hero dark={dark} />
        <Projects />
        <About />
        <EducationExperience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
