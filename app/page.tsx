import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Documents } from "@/components/documents";
import { Contact } from "@/components/contact";
import { AnimatedBackground } from "@/components/animated-background";

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Fixed Left Sidebar */}
      <Hero />

      {/* Scrollable Right Content */}
      <main className="lg:w-1/2 lg:ml-auto p-8 lg:p-16 lg:pt-24 relative z-10">
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Documents />
        <Contact />
      </main>
    </div>
  );
}
