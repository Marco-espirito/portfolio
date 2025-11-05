import Navbar from "./component/Accueil";
import Hero from "./component/Hero";
import Projects from "./component/Project";
import Skills from "./component/Competence";
export default function App() {
  return (
    <main className="tw-min-h-screen tw-bg-[#0b1620] tw-text-white">
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
    </main>
  );
}
