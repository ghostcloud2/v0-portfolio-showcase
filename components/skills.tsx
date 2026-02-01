"use client";

import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { Code2, Cpu, Database, Wrench, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend & Web Development",
    icon: Globe,
    skills: [
      "React (18/19)",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Hooks",
      "Context API",
      "Atomic Design",
      "Tailwind CSS",
      "shadcn/ui",
      "Responsive UI",
    ],
  },
  {
    title: "AI-Native & Automation",
    icon: Cpu,
    skills: [
      "Lovable.dev",
      "v0.dev",
      "Bolt.new",
      "Langflow",
      "Google Antigravity",
      "MCPs",
      "Docker",
    ],
  },
  {
    title: "State, Data & APIs",
    icon: Database,
    skills: [
      "REST APIs",
      "Fetch/Axios",
      "JSON",
      "Supabase",
      "PostgreSQL",
      "TanStack Query",
      "Zustand",
    ],
  },
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Kotlin",
      "Java",
      "Dart",
      "SQL",
      "C++",
    ],
  },
  {
    title: "DevOps & Engineering",
    icon: Wrench,
    skills: [
      "Docker",
      "Git/GitHub",
      "Vercel",
      "Jira",
      "Manual Testing",
      "UAT",
      "API Security",
    ],
  },
];

export function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 scroll-mt-24">
      <div
        ref={ref}
        className={`scroll-animate ${isVisible ? "visible" : ""}`}
      >
        <h3 className="text-xs font-semibold tracking-widest text-muted-foreground mb-8 lg:hidden">
          SKILLS
        </h3>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Technical Skills
          </h2>
          <p className="text-muted-foreground">
            Technologies and tools I work with
          </p>
        </div>

        <div className="space-y-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-500 scroll-animate stagger-${Math.min(index + 1, 5)} ${isVisible ? "visible" : ""}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <category.icon className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-semibold text-foreground">
                  {category.title}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-secondary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default"
                    style={{
                      animationDelay: isVisible
                        ? `${index * 100 + skillIndex * 50}ms`
                        : "0ms",
                    }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
