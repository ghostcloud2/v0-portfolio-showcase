"use client";

import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 scroll-mt-24">
      <div
        ref={ref}
        className={`scroll-animate ${isVisible ? "visible" : ""}`}
      >
        <h3 className="text-xs font-semibold tracking-widest text-muted-foreground mb-8 lg:hidden">
          ABOUT
        </h3>
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p className={`scroll-animate stagger-1 ${isVisible ? "visible" : ""}`}>
            Frontend Developer seeking a role aligned with{" "}
            <span className="text-foreground font-medium">
              AI-assisted React development
            </span>
            , where I can leverage hands-on experience with{" "}
            <span className="text-primary font-semibold">Lovable.dev</span>, React Hooks,
            JSON/API integration, and Tailwind CSS to rapidly build and
            professionalize AI-generated frontend applications.
          </p>
          <p className={`scroll-animate stagger-2 ${isVisible ? "visible" : ""}`}>
            Experienced in refining AI output, fixing logic issues, architecting
            state management, and delivering clean, maintainable,{" "}
            <span className="text-foreground font-medium">
              production-ready React components
            </span>
            , supported by a comprehensive portfolio of real-world AI-native
            frontend projects.
          </p>
          <p className={`scroll-animate stagger-3 ${isVisible ? "visible" : ""}`}>
            My approach combines{" "}
            <span className="text-foreground font-medium">
              system-level thinking
            </span>{" "}
            with a curiosity-driven mindset, actively exploring agentic AI systems
            and emerging frontend paradigms to stay at the cutting edge of web
            development.
          </p>
        </div>

        {/* Stats */}
        <div className={`grid grid-cols-3 gap-6 mt-12 scroll-animate stagger-4 ${isVisible ? "visible" : ""}`}>
          {[
            { value: "7+", label: "Projects" },
            { value: "2+", label: "Years Learning" },
            { value: "100%", label: "Passion" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-colors"
            >
              <div className="text-2xl lg:text-3xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
