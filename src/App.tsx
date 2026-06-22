import { useState } from "react";
import { BootScreen } from "./components/BootScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    <div className="scanlines">
      {!booted && <BootScreen onDone={() => setBooted(true)} />}

      <div className="bg-grid min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
