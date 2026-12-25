import Skills from "./components/skills/Skills";
import Navigation from "./components/Navigation";
import Projects from "./components/projects/Projects";
import HeroToAbout from "./components/HeroToAbout";
import { ViewProvider } from "./contexts/ViewContext";

function App() {
  return (
    <>
      <main>
        <ViewProvider>
          <Navigation />
          <HeroToAbout />
        </ViewProvider>
        <Projects />
        <Skills />
      </main>
    </>
  );
}

export default App;
