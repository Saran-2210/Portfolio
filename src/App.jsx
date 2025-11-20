import Hero from "./components/Hero";
import Summary from "./components/Summary";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Academics from "./components/Academics";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="font-sans scroll-smooth">
      <Hero />
      <Summary />
      <Academics />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
