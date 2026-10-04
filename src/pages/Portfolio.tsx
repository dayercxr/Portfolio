import { Background } from "@/components/background.tsx";
import { Navbar } from "@/components/navbar/navbar.tsx";
import { Hero } from "@/components/hero/hero.tsx";
import { Education } from "@/components/education/education.tsx";
import { Experience } from "@/components/experience/experience.tsx";

function Portfolio() {
  return (
    <>
      <Background />
      <Navbar />
      <Hero />
      <Experience />
      <Education />
    </>
  );
}

export default Portfolio;
